'use strict';

const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { startTestApp } = require('./helpers/testApp');
const {
  createAcademicBase, createStudent, createOccurrence, daysFromToday, expectOk,
} = require('./helpers/fixtures');

let t;
let coordinator;
let staff;
let direction;
let measures;

before(async () => {
  t = await startTestApp();
  coordinator = await t.clientFor('coordenador');
  staff = await t.clientFor('funcionario');
  direction = await t.clientFor('direcao');
  const base = await createAcademicBase(coordinator);
  const student = await createStudent(coordinator, base.turma);
  const occurrence = await createOccurrence(coordinator, [student.id], { data: daysFromToday(-10) });

  const make = async (descricao, prazo) => expectOk(await staff.post('/api/measures', {
    ocorrenciaId: occurrence.id, alunoId: student.id, descricao, prazo,
  }), 201);
  measures = {
    soon: await make('Medida a vencer', daysFromToday(2)),
    today: await make('Medida que termina hoje', daysFromToday(0)),
    late: await make('Medida vencida', daysFromToday(-3)),
    far: await make('Medida distante', daysFromToday(30)),
    done: await make('Medida já cumprida', daysFromToday(-1)),
  };
  await staff.patch(`/api/measures/${measures.done.id}/complete`, { dataCumprimento: daysFromToday(-2) });
});
after(async () => { await t.close(); });

const notificationsOf = async (client) => (await client.get('/api/notifications')).body.data;

test('a verificação gera lembretes e avisos de vencimento, e ignora distantes e cumpridas', async () => {
  const run = await coordinator.post('/api/notifications/check');
  assert.equal(run.status, 200);
  assert.equal(run.body.data.ignoradasCumpridas, 1);

  const list = await notificationsOf(coordinator);
  const byMeasure = (id) => list.filter((n) => n.medidaId === id);

  assert.equal(byMeasure(measures.soon.id)[0].tipo, 'lembrete');
  assert.match(byMeasure(measures.soon.id)[0].mensagem, /termina em 2 dia/);
  assert.match(byMeasure(measures.today.id)[0].mensagem, /termina hoje/);
  assert.equal(byMeasure(measures.late.id)[0].tipo, 'vencida');
  assert.match(byMeasure(measures.late.id)[0].mensagem, /3 dia\(s\) de atraso/);
  assert.equal(byMeasure(measures.far.id).length, 0, 'medida distante não gera lembrete');
  assert.equal(byMeasure(measures.done.id).length, 0, 'medida cumprida não gera lembrete');
});

test('repetir a verificação não duplica notificações', async () => {
  const before = (await notificationsOf(coordinator)).length;
  const again = await coordinator.post('/api/notifications/check');
  assert.equal(again.body.data.lembretesCriados, 0);
  assert.equal(again.body.data.vencidasCriadas, 0);
  assert.equal((await notificationsOf(coordinator)).length, before);

  const keys = (await notificationsOf(coordinator)).map((n) => `${n.medidaId}|${n.tipo}`);
  assert.equal(new Set(keys).size, keys.length);
});

test('o Funcionário que registou as medidas também é notificado; a Direcção não', async () => {
  const staffId = (await staff.get('/api/auth/me')).body.data.user.id;
  const staffList = await notificationsOf(staff);
  assert.equal(staffList.length, 3);
  assert.ok(staffList.every((n) => n.utilizadorId === staffId));
  assert.deepEqual(await notificationsOf(direction), []);
});

test('cada utilizador só vê e marca as suas notificações', async () => {
  const own = (await notificationsOf(staff))[0];
  assert.equal(own.lida, false);

  // O coordenador não consegue ler/marcar a notificação do funcionário.
  const coordinatorIds = (await notificationsOf(coordinator)).map((n) => n.id);
  assert.ok(!coordinatorIds.includes(own.id), 'cada destinatário recebe a sua própria notificação');
  assert.equal((await coordinator.patch(`/api/notifications/${own.id}/read`)).status, 404);
  assert.equal((await direction.patch(`/api/notifications/${own.id}/read`)).status, 404);

  const read = await staff.patch(`/api/notifications/${own.id}/read`);
  assert.equal(read.status, 200);
  assert.equal(read.body.data.lida, true);

  const unread = await staff.get('/api/notifications?lida=false');
  assert.ok(unread.body.data.every((n) => !n.lida));
  assert.ok(unread.body.data.every((n) => n.id !== own.id));
  assert.equal((await staff.patch('/api/notifications/nao-existe/read')).status, 404);
  assert.equal((await staff.get('/api/notifications?tipo=xpto')).status, 400);
});

test('depois de cumprida, a medida deixa de gerar lembretes', async () => {
  const before = (await notificationsOf(coordinator)).length;
  await staff.patch(`/api/measures/${measures.soon.id}/complete`, {});
  const lateOnes = await coordinator.post('/api/notifications/check');
  assert.equal(lateOnes.body.data.lembretesCriados, 0);
  assert.equal((await notificationsOf(coordinator)).length, before);
  assert.equal(lateOnes.body.data.ignoradasCumpridas, 2);
});

test('a verificação manual é exclusiva do Coordenador e as notificações ficam no JSON', async () => {
  assert.equal((await staff.post('/api/notifications/check')).status, 403);
  assert.equal((await direction.post('/api/notifications/check')).status, 403);

  const fs = require('node:fs');
  const db = JSON.parse(fs.readFileSync(t.dbPath, 'utf8'));
  assert.ok(db.notifications.length >= 6);
  assert.ok(db.notifications.every((n) => n.id && n.utilizadorId && n.medidaId && n.mensagem && n.tipo && n.data && n.lida !== undefined));
});

test('o agendador (actor Tempo) executa a mesma verificação', async () => {
  const result = t.app.scheduler.runOnce();
  assert.equal(result.lembretesCriados, 0);
  assert.equal(result.vencidasCriadas, 0);
});
