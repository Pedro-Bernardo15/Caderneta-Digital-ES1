'use strict';

const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { startTestApp, DEMO_ACCOUNTS } = require('./helpers/testApp');

let t;
before(async () => { t = await startTestApp(); });
after(async () => { await t.close(); });

test('login válido devolve o utilizador e uma cookie HttpOnly + SameSite', async () => {
  const client = t.newClient();
  const res = await client.login(DEMO_ACCOUNTS.coordenador.username, DEMO_ACCOUNTS.coordenador.password);

  assert.equal(res.status, 200);
  assert.equal(res.body.success, true);
  assert.equal(res.body.data.user.role, 'coordenador');
  assert.equal(res.body.data.user.passwordHash, undefined, 'o hash nunca pode ser exposto');
  assert.match(client.lastSetCookie, /HttpOnly/);
  assert.match(client.lastSetCookie, /SameSite=Strict/);

  const me = await client.get('/api/auth/me');
  assert.equal(me.status, 200);
  assert.equal(me.body.data.user.username, 'coordenador');
});

test('login inválido devolve 401 com mensagem genérica (sem revelar se o utilizador existe)', async () => {
  const wrongPassword = await t.newClient().login('coordenador', 'errada123');
  const unknownUser = await t.newClient().login('nao.existe', 'qualquer123');

  assert.equal(wrongPassword.status, 401);
  assert.equal(unknownUser.status, 401);
  assert.equal(wrongPassword.body.message, unknownUser.body.message);
  assert.equal(wrongPassword.body.success, false);
  assert.ok(Array.isArray(wrongPassword.body.errors));
});

test('login sem campos obrigatórios devolve 400', async () => {
  const res = await t.newClient().post('/api/auth/login', { username: 'coordenador' });
  assert.equal(res.status, 400);
  assert.equal(res.body.errors[0].field, 'password');
});

test('rotas protegidas devolvem 401 sem autenticação', async () => {
  const client = t.newClient();
  const paths = [
    '/api/auth/me', '/api/users', '/api/shifts', '/api/turmas', '/api/students',
    '/api/occurrences', '/api/measures', '/api/guardians', '/api/meetings',
    '/api/notifications', '/api/reports/measures', '/api/students/x/history',
  ];
  for (const path of paths) {
    const res = await client.get(path);
    assert.equal(res.status, 401, `${path} deveria exigir autenticação`);
    assert.equal(res.body.success, false);
  }
  const post = await client.post('/api/students', {});
  assert.equal(post.status, 401);
});

test('uma cookie de sessão forjada é rejeitada', async () => {
  const client = t.newClient();
  client.cookie = 'caderneta_sid=token-inventado';
  const res = await client.get('/api/auth/me');
  assert.equal(res.status, 401);
});

test('logout termina a sessão', async () => {
  const client = await t.clientFor('funcionario');
  assert.equal((await client.get('/api/auth/me')).status, 200);

  const cookieBefore = client.cookie;
  const out = await client.post('/api/auth/logout');
  assert.equal(out.status, 200);

  // Mesmo reutilizando a cookie antiga, a sessão já não é válida.
  client.cookie = cookieBefore;
  assert.equal((await client.get('/api/auth/me')).status, 401);
});

test('as palavras-passe são guardadas com scrypt + salt, nunca em texto simples', async () => {
  const raw = fs.readFileSync(t.dbPath, 'utf8');
  const db = JSON.parse(raw);

  for (const account of Object.values(DEMO_ACCOUNTS)) {
    assert.ok(!raw.includes(account.password), 'palavra-passe em texto simples no ficheiro');
  }
  const hashes = db.users.map((u) => u.passwordHash);
  assert.ok(hashes.every((h) => h.startsWith('scrypt$')));
  assert.equal(new Set(hashes).size, hashes.length);
});

test('demasiadas tentativas falhadas bloqueiam o login (429)', async () => {
  const coordinator = await t.clientFor('coordenador');
  const created = await coordinator.post('/api/users', {
    nome: 'Utilizador Bloqueio', username: 'bloqueio', password: 'Segura#123', role: 'funcionario',
  });
  assert.equal(created.status, 201);

  const attacker = t.newClient();
  for (let i = 0; i < 5; i += 1) {
    assert.equal((await attacker.login('bloqueio', 'errada#123')).status, 401);
  }
  // Mesmo com a palavra-passe certa, o par fica bloqueado.
  const blocked = await attacker.login('bloqueio', 'Segura#123');
  assert.equal(blocked.status, 429);
  assert.ok(blocked.headers.get('retry-after'));
});

test('JSON inválido e rotas inexistentes usam o formato de erro consistente', async () => {
  const badJson = await fetch(`${t.baseUrl}/api/auth/login`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{nao-e-json',
  });
  assert.equal(badJson.status, 400);
  const badBody = await badJson.json();
  assert.deepEqual(Object.keys(badBody).sort(), ['errors', 'message', 'success']);

  const missing = await t.newClient().get('/api/nao-existe');
  assert.equal(missing.status, 404);
  assert.equal(missing.body.success, false);
});
