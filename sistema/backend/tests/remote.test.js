'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const { startFakeSupabase } = require('./helpers/fakeSupabase');
const { startRemoteTestApp, DEMO_ACCOUNTS } = require('./helpers/testApp');
const {
  createAcademicBase, createStudent, createOccurrence, expectOk, daysFromToday, unique,
} = require('./helpers/fixtures');
const { Database } = require('../db/database');
const { SupabaseDriver } = require('../db/supabaseDriver');

/** Corre o corpo com um Supabase simulado e uma app ligada a ele. */
async function withRemote(body, { configOverrides } = {}) {
  const fake = await startFakeSupabase();
  const app = await startRemoteTestApp(fake, { configOverrides });
  try {
    await body({ fake, app });
  } finally {
    await app.close();
    await fake.close();
  }
}

test('modo remoto: o primeiro pedido cria as contas iniciais na base de dados (uma só vez)', () => withRemote(async ({ fake, app }) => {
  const coordinator = await app.clientFor('coordenador');
  assert.equal((await coordinator.get('/api/auth/me')).body.data.user.role, 'coordenador');
  assert.equal(fake.count('users'), 3);

  await app.clientFor('direcao');
  await app.clientFor('funcionario');
  assert.equal(fake.count('users'), 3, 'o arranque inicial não repete');
  assert.ok(fake.rows('users').every((u) => u.passwordHash.startsWith('scrypt$')));
}));

test('modo remoto: dados e sessões sobrevivem a um "cold start" (outra instância, mesma base de dados)', () => withRemote(async ({ fake, app }) => {
  const coordinator = await app.clientFor('coordenador');
  const base = await createAcademicBase(coordinator);
  const student = await createStudent(coordinator, base.turma, { nome: 'Aluno Remoto' });
  const occurrence = await createOccurrence(coordinator, [student.id]);
  const measure = expectOk(await coordinator.post('/api/measures', {
    ocorrenciaId: occurrence.id, alunoId: student.id, descricao: 'Medida', prazo: daysFromToday(5),
  }), 201);
  await coordinator.patch(`/api/measures/${measure.id}/complete`, {});

  // Outra instância da aplicação (como outra invocação serverless), mesma BD.
  const second = await startRemoteTestApp(fake);
  try {
    const sameSession = second.newClient();
    sameSession.cookie = coordinator.cookie; // a cookie criada na 1.ª instância
    assert.equal((await sameSession.get('/api/auth/me')).status, 200, 'a sessão está na base de dados');

    const history = expectOk(await sameSession.get(`/api/students/${student.id}/history`));
    assert.equal(history.aluno.nome, 'Aluno Remoto');
    assert.equal(history.medidas[0].estado, 'Cumprida');
    assert.equal(fake.count('users'), 3, 'não recriou as contas');
  } finally {
    await second.close();
  }
}));

test('modo remoto: o logout remove a sessão da base de dados', () => withRemote(async ({ fake, app }) => {
  const client = await app.clientFor('funcionario');
  assert.equal(fake.count('sessions'), 1);
  const cookie = client.cookie;

  assert.equal((await client.post('/api/auth/logout')).status, 200);
  assert.equal(fake.count('sessions'), 0);

  client.cookie = cookie;
  assert.equal((await client.get('/api/auth/me')).status, 401);
}));

test('modo remoto: pedidos de leitura não escrevem na base de dados', () => withRemote(async ({ fake, app }) => {
  const coordinator = await app.clientFor('coordenador');
  const writesBefore = fake.state.applyCalls;
  for (const path of ['/api/auth/me', '/api/students', '/api/turmas', '/api/reports/summary', '/api/notifications']) {
    assert.equal((await coordinator.get(path)).status, 200);
  }
  assert.equal((await coordinator.get('/api/students/nao-existe')).status, 404);
  assert.equal(fake.state.applyCalls, writesBefore);
}));

test('modo remoto: se a gravação falha, o cliente recebe erro genérico e nada fica a meio', () => withRemote(async ({ fake, app }) => {
  const coordinator = await app.clientFor('coordenador');

  fake.state.failNextApply = true;
  const failed = await coordinator.post('/api/shifts', { nome: 'Turno Fantasma' });
  assert.equal(failed.status, 500);
  assert.equal(failed.body.message, 'Erro interno do servidor.');
  assert.ok(!JSON.stringify(failed.body).includes('falha simulada'), 'sem detalhes internos');

  const shifts = expectOk(await coordinator.get('/api/shifts'));
  assert.equal(shifts.length, 0, 'o turno não ficou na memória nem na BD');
  assert.equal(fake.count('shifts'), 0);

  assert.equal((await coordinator.post('/api/shifts', { nome: 'Turno Real' })).status, 201);
  assert.equal(fake.count('shifts'), 1);
}));

test('modo remoto: pedidos simultâneos são serializados e nenhum registo se perde', () => withRemote(async ({ fake, app }) => {
  const coordinator = await app.clientFor('coordenador');
  const base = await createAcademicBase(coordinator);
  fake.state.delayMs = 5; // latência de rede simulada, para forçar sobreposição

  const results = await Promise.all(Array.from({ length: 12 }, (_, i) => coordinator.post('/api/students', {
    nome: `Aluno ${i}`, numeroProcesso: `PAR-${i}`, dataNascimento: '2010-01-01', genero: 'masculino', turmaId: base.turma.id,
  })));
  assert.ok(results.every((r) => r.status === 201), results.map((r) => r.status).join(','));
  assert.equal(fake.count('students'), 12);

  // Duplicado em simultâneo: só um é aceite.
  const dup = await Promise.all([1, 2, 3].map(() => coordinator.post('/api/students', {
    nome: 'Duplicado', numeroProcesso: 'PAR-DUP', dataNascimento: '2010-01-01', genero: 'feminino', turmaId: base.turma.id,
  })));
  assert.deepEqual(dup.map((r) => r.status).sort(), [201, 409, 409]);
  assert.equal(fake.count('students'), 13);
}));

test('modo remoto: chave inválida ou falha da BD não expõe detalhes ao cliente', async () => {
  const fake = await startFakeSupabase();
  const app = await startRemoteTestApp(fake, {
    configOverrides: { supabase: { url: fake.url, serviceKey: 'chave-errada-secreta' } },
  });
  try {
    const res = await app.newClient().post('/api/auth/login', { username: 'coordenador', password: 'Coord#2026' });
    assert.equal(res.status, 500);
    const text = JSON.stringify(res.body);
    assert.ok(!text.includes('chave-errada-secreta') && !text.includes('Invalid API key'));
  } finally {
    await app.close();
    await fake.close();
  }
});

test('modo remoto: ADMIN_* cria só esse Coordenador (sem contas públicas de demonstração)', () => withRemote(async ({ fake, app }) => {
  const admin = app.newClient();
  const ok = await admin.login('admin.escola', 'Segura#2026');
  assert.equal(ok.status, 200);
  assert.equal(ok.body.data.user.role, 'coordenador');
  assert.equal(ok.body.data.user.nome, 'Admin da Escola');
  assert.equal(fake.count('users'), 1);

  for (const account of Object.values(DEMO_ACCOUNTS)) {
    assert.equal((await app.newClient().login(account.username, account.password)).status, 401);
  }
}, {
  configOverrides: { initialAdmin: { nome: 'Admin da Escola', username: 'admin.escola', password: 'Segura#2026' } },
}));

test('ADMIN_* inválido ou ausente em produção devolve 503 com instruções (nunca cria contas públicas)', async () => {
  const cases = [
    [{ initialAdmin: null, env: 'production' }, /ADMIN_USERNAME e ADMIN_PASSWORD/],
    [{ initialAdmin: { nome: 'A', username: 'ab', password: 'Segura#2026' } }, /ADMIN_USERNAME inválido/],
    [{ initialAdmin: { nome: 'A', username: 'admin1', password: 'curta' } }, /ADMIN_PASSWORD inválida/],
  ];
  for (const [configOverrides, message] of cases) {
    await withRemote(async ({ fake, app }) => {
      const res = await app.newClient().post('/api/auth/login', { username: 'x', password: 'y' });
      assert.equal(res.status, 503);
      assert.match(res.body.message, message);
      assert.equal(fake.count('users'), 0);
    }, { configOverrides });
  }
});

test('cron de prazos: exige CRON_SECRET e gera as notificações', () => withRemote(async ({ fake, app }) => {
  const coordinator = await app.clientFor('coordenador');
  const base = await createAcademicBase(coordinator);
  const student = await createStudent(coordinator, base.turma);
  const occurrence = await createOccurrence(coordinator, [student.id], { data: daysFromToday(-10) });
  expectOk(await coordinator.post('/api/measures', {
    ocorrenciaId: occurrence.id, alunoId: student.id, descricao: 'A vencer', prazo: daysFromToday(1),
  }), 201);

  const call = (headers) => fetch(`${app.baseUrl}/api/cron/check-deadlines`, { headers }).then(async (r) => ({
    status: r.status, body: await r.json(),
  }));
  assert.equal((await call({})).status, 401);
  assert.equal((await call({ Authorization: 'Bearer errado' })).status, 401);
  assert.equal((await call({ Authorization: 'Bearer segredo-do-cron' })).status, 200);
  const again = await call({ Authorization: 'Bearer segredo-do-cron' });
  assert.equal(again.body.data.lembretesCriados, 0, 'sem duplicados');
  assert.equal(fake.count('notifications'), 1);
  const mine = expectOk(await coordinator.get('/api/notifications'));
  assert.equal(mine[0].tipo, 'lembrete');
}, { configOverrides: { cronSecret: 'segredo-do-cron' } }));

test('cron de prazos fica desactivado sem CRON_SECRET', () => withRemote(async ({ app }) => {
  const res = await fetch(`${app.baseUrl}/api/cron/check-deadlines`, { headers: { Authorization: 'Bearer ' } });
  assert.equal(res.status, 401);
  const noHeader = await fetch(`${app.baseUrl}/api/cron/check-deadlines`);
  assert.equal(noHeader.status, 401);
}));

test('Database remota: o rollback descarta alterações pendentes e o flush só envia o que mudou', async () => {
  const fake = await startFakeSupabase();
  try {
    const db = new Database(new SupabaseDriver({ url: fake.url, serviceKey: fake.serviceKey }));
    await db.refresh();
    assert.equal(db.created, true);

    assert.throws(() => db.transaction(() => {
      db.collection('shifts').insert({ id: 'a', nome: 'A' });
      throw new Error('falha');
    }), /falha/);
    await db.flush();
    assert.equal(fake.state.applyCalls, 0, 'nada para enviar após rollback');

    db.transaction(() => {
      db.collection('shifts').insert({ id: 'a', nome: 'A' });
      db.collection('shifts').insert({ id: 'b', nome: 'B' });
    });
    await db.flush();
    assert.equal(fake.state.applyCalls, 1);
    assert.equal(fake.count('shifts'), 2);

    db.transaction(() => { db.collection('shifts').update('a', { nome: 'A2' }); });
    db.transaction(() => { db.collection('shifts').remove('b'); });
    await db.flush();
    assert.deepEqual(fake.rows('shifts').map((s) => s.nome), ['A2']);

    // Falha de gravação: o refresh seguinte repõe o estado real.
    db.transaction(() => { db.collection('shifts').insert({ id: 'c', nome: 'C' }); });
    fake.state.failNextApply = true;
    await assert.rejects(db.flush(), /Supabase caderneta_apply falhou/);
    await db.refresh();
    assert.deepEqual(db.collection('shifts').all().map((s) => s.id), ['a']);
  } finally {
    await fake.close();
  }
});

test('entrada da Vercel (api/index.js): trata pedidos HTTP reais com configuração por variáveis de ambiente', async () => {
  const fake = await startFakeSupabase();
  const saved = { ...process.env };
  Object.assign(process.env, {
    SUPABASE_URL: fake.url,
    SUPABASE_SERVICE_KEY: fake.serviceKey,
    ADMIN_USERNAME: 'admin.vercel',
    ADMIN_PASSWORD: 'Segura#2026',
    SEED_DEMO_DATA: 'false',
    LOG_LEVEL: 'silent',
    LOG_REQUESTS: 'false',
    NODE_ENV: 'production',
    VERCEL: '1',
  });
  delete require.cache[require.resolve('../api/[...path].js')];
  const handler = require('../api/[...path].js');
  const server = http.createServer(handler);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const base = `http://127.0.0.1:${server.address().port}`;

  try {
    const health = await (await fetch(`${base}/api/health`)).json();
    assert.equal(health.success, true);

    const login = await fetch(`${base}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Forwarded-For': '203.0.113.7' },
      body: JSON.stringify({ username: 'admin.vercel', password: 'Segura#2026' }),
    });
    assert.equal(login.status, 200);
    const cookie = login.headers.get('set-cookie');
    assert.match(cookie, /HttpOnly/);
    assert.match(cookie, /Secure/, 'em produção a cookie é Secure');
    assert.match(cookie, /SameSite=Strict/);

    const me = await fetch(`${base}/api/auth/me`, { headers: { Cookie: cookie.split(';')[0] } });
    assert.equal((await me.json()).data.user.username, 'admin.vercel');
    assert.equal(fake.count('users'), 1);
  } finally {
    await new Promise((resolve) => { server.close(resolve); server.closeAllConnections?.(); });
    for (const key of Object.keys(process.env)) if (!(key in saved)) delete process.env[key];
    Object.assign(process.env, saved);
    delete require.cache[require.resolve('../api/[...path].js')];
    await fake.close();
  }
});

test('entrada da Vercel: se a aplicação não arranca, devolve 500 JSON genérico (sem detalhes)', async () => {
  const fs = require('node:fs');
  const os = require('node:os');
  const path = require('node:path');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'caderneta-vercel-'));
  const corrupted = path.join(dir, 'database.json');
  fs.writeFileSync(corrupted, '{ corrompido');

  const saved = { ...process.env };
  delete process.env.SUPABASE_URL;
  delete process.env.SUPABASE_SERVICE_KEY;
  Object.assign(process.env, { DB_PATH: corrupted, LOG_LEVEL: 'silent', LOG_REQUESTS: 'false' });
  const origError = console.error;
  console.error = () => {}; // o erro é registado no servidor de propósito
  delete require.cache[require.resolve('../api/[...path].js')];
  const handler = require('../api/[...path].js');
  const server = http.createServer(handler);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));

  try {
    const res = await fetch(`http://127.0.0.1:${server.address().port}/api/health`);
    assert.equal(res.status, 500);
    const body = await res.json();
    assert.deepEqual(Object.keys(body).sort(), ['errors', 'message', 'success']);
    assert.ok(!JSON.stringify(body).includes(corrupted), 'não revela caminhos do servidor');
    // Pedidos seguintes continuam a receber a mesma resposta controlada.
    assert.equal((await fetch(`http://127.0.0.1:${server.address().port}/api/health`)).status, 500);
  } finally {
    console.error = origError;
    await new Promise((resolve) => { server.close(resolve); server.closeAllConnections?.(); });
    for (const key of Object.keys(process.env)) if (!(key in saved)) delete process.env[key];
    Object.assign(process.env, saved);
    delete require.cache[require.resolve('../api/[...path].js')];
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
