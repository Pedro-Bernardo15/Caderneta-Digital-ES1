'use strict';

const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { startTestApp } = require('./helpers/testApp');

let t;
let coordinator;
before(async () => {
  t = await startTestApp();
  coordinator = await t.clientFor('coordenador');
});
after(async () => { await t.close(); });

test('o Coordenador cria utilizadores que conseguem iniciar sessão', async () => {
  const res = await coordinator.post('/api/users', {
    nome: 'Ana Teste', username: 'ana.teste', password: 'Segura#123', role: 'funcionario',
  });
  assert.equal(res.status, 201);
  assert.equal(res.body.data.passwordHash, undefined);
  assert.equal(res.body.data.activo, true);

  const login = await t.newClient().login('ana.teste', 'Segura#123');
  assert.equal(login.status, 200);
  assert.equal(login.body.data.user.role, 'funcionario');
});

test('username duplicado (sem distinguir maiúsculas) devolve 409', async () => {
  await coordinator.post('/api/users', {
    nome: 'Rui Teste', username: 'rui.teste', password: 'Segura#123', role: 'direcao',
  });
  const dup = await coordinator.post('/api/users', {
    nome: 'Outro', username: 'RUI.TESTE', password: 'Segura#123', role: 'direcao',
  });
  assert.equal(dup.status, 409);
});

test('validação: campos obrigatórios, perfil inválido e palavra-passe fraca', async () => {
  const empty = await coordinator.post('/api/users', {});
  assert.equal(empty.status, 400);
  const fields = empty.body.errors.map((e) => e.field);
  assert.ok(['nome', 'username', 'password', 'role'].every((f) => fields.includes(f)));

  const badRole = await coordinator.post('/api/users', {
    nome: 'X Y', username: 'xy.teste', password: 'Segura#123', role: 'administrador',
  });
  assert.equal(badRole.status, 400);

  const weak = await coordinator.post('/api/users', {
    nome: 'X Y', username: 'xy.teste', password: 'curta', role: 'funcionario',
  });
  assert.equal(weak.status, 400);
});

test('o Coordenador altera o perfil e a palavra-passe; a nova palavra-passe passa a valer', async () => {
  const created = await coordinator.post('/api/users', {
    nome: 'Rita Teste', username: 'rita.teste', password: 'Segura#123', role: 'funcionario',
  });
  const id = created.body.data.id;

  const victim = t.newClient();
  await victim.login('rita.teste', 'Segura#123');
  assert.equal((await victim.get('/api/auth/me')).status, 200);

  const upd = await coordinator.put(`/api/users/${id}`, { role: 'direcao', password: 'Nova#12345' });
  assert.equal(upd.status, 200);
  assert.equal(upd.body.data.role, 'direcao');

  // A sessão antiga foi invalidada e a palavra-passe antiga já não serve.
  assert.equal((await victim.get('/api/auth/me')).status, 401);
  assert.equal((await t.newClient().login('rita.teste', 'Segura#123')).status, 401);
  const fresh = await t.newClient().login('rita.teste', 'Nova#12345');
  assert.equal(fresh.body.data.user.role, 'direcao');
});

test('uma conta desactivada deixa de poder entrar e perde a sessão', async () => {
  const created = await coordinator.post('/api/users', {
    nome: 'Paulo Teste', username: 'paulo.teste', password: 'Segura#123', role: 'funcionario',
  });
  const session = t.newClient();
  await session.login('paulo.teste', 'Segura#123');

  const upd = await coordinator.put(`/api/users/${created.body.data.id}`, { activo: false });
  assert.equal(upd.status, 200);
  assert.equal((await session.get('/api/auth/me')).status, 401);
  assert.equal((await t.newClient().login('paulo.teste', 'Segura#123')).status, 401);
});

test('não é possível remover o último Coordenador activo', async () => {
  const me = (await coordinator.get('/api/auth/me')).body.data.user;
  const demote = await coordinator.put(`/api/users/${me.id}`, { role: 'funcionario' });
  assert.equal(demote.status, 422);
  const deactivate = await coordinator.put(`/api/users/${me.id}`, { activo: false });
  assert.equal(deactivate.status, 422);
});

test('utilizador inexistente devolve 404; actualização vazia devolve 400', async () => {
  assert.equal((await coordinator.get('/api/users/nao-existe')).status, 404);
  assert.equal((await coordinator.put('/api/users/nao-existe', { nome: 'X' })).status, 404);
  const me = (await coordinator.get('/api/auth/me')).body.data.user;
  assert.equal((await coordinator.put(`/api/users/${me.id}`, {})).status, 400);
});

test('um Coordenador não pode desactivar-se nem mudar o próprio perfil', async () => {
  const me = (await coordinator.get('/api/auth/me')).body.data.user;
  const second = await coordinator.post('/api/users', {
    nome: 'Segundo Coordenador', username: 'coord.segundo', password: 'Segura#123', role: 'coordenador',
  });
  assert.equal(second.status, 201);

  // Mesmo existindo outro Coordenador activo, a auto-desactivação é recusada.
  const self = await coordinator.put(`/api/users/${me.id}`, { activo: false });
  assert.equal(self.status, 422);
  assert.match(self.body.message, /própria conta/);

  const role = await coordinator.put(`/api/users/${me.id}`, { role: 'funcionario' });
  assert.equal(role.status, 422);
  assert.match(role.body.message, /própria conta/);

  // Outro Coordenador pode gerir a conta; a regra do último activo mantém-se.
  const other = t.newClient();
  assert.equal((await other.login('coord.segundo', 'Segura#123')).status, 200);
  assert.equal((await other.put(`/api/users/${me.id}`, { activo: false })).status, 200);
});

test('com usernames repetidos, o login usa a conta activa (nunca a desactivada)', async () => {
  const duplicado = await startTestApp();
  try {
    const { db } = duplicado.app;
    const users = db.collection('users');
    const original = users.findOne((u) => u.username === 'coordenador');
    const now = new Date().toISOString();

    // Reproduz o que aconteceu na publicação: a mesma conta criada duas vezes.
    // A cópia desactivada fica primeiro na lista e a activa depois.
    db.transaction(() => {
      users.update(original.id, { activo: false });
      users.insert({
        id: 'conta-duplicada',
        nome: 'Coordenador Duplicado',
        username: 'Coordenador',
        passwordHash: original.passwordHash,
        role: 'coordenador',
        activo: true,
        createdAt: now,
        updatedAt: now,
      });
    });

    const login = await duplicado.newClient().login('coordenador', 'Coord#2026');
    assert.equal(login.status, 200);
    assert.equal(login.body.data.user.id, 'conta-duplicada');
    assert.equal(login.body.data.user.activo, true);
  } finally {
    await duplicado.close();
  }
});
