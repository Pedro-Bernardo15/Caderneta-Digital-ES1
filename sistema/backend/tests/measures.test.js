'use strict';

const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { startTestApp } = require('./helpers/testApp');
const {
  createAcademicBase, createStudent, createOccurrence, daysFromToday, today,
} = require('./helpers/fixtures');

let t;
let coordinator;
let staff;
let direction;
let student;
let other;
let occurrence;
before(async () => {
  t = await startTestApp();
  coordinator = await t.clientFor('coordenador');
  staff = await t.clientFor('funcionario');
  direction = await t.clientFor('direcao');
  const base = await createAcademicBase(coordinator);
  student = await createStudent(coordinator, base.turma);
  other = await createStudent(coordinator, base.turma);
  occurrence = await createOccurrence(coordinator, [student.id], { data: daysFromToday(-3) });
});
after(async () => { await t.close(); });

const newMeasure = (overrides = {}) => ({
  ocorrenciaId: occurrence.id,
  alunoId: student.id,
  descricao: 'Trabalho de interesse comunitário',
  prazo: daysFromToday(10),
  ...overrides,
});

test('RN03: uma medida começa sempre "Por cumprir", sem data de cumprimento', async () => {
  const res = await staff.post('/api/measures', newMeasure());
  assert.equal(res.status, 201);
  const m = res.body.data;
  assert.equal(m.estado, 'Por cumprir');
  assert.equal(m.dataCumprimento, null);
  assert.equal(m.prazo, daysFromToday(10));
  assert.equal(m.situacao, 'no_prazo');
  assert.equal(m.vencida, false);
  assert.equal(m.createdBy, (await staff.get('/api/auth/me')).body.data.user.id);
});

test('RN03: o cliente não pode definir o estado inicial nem a data de cumprimento', async () => {
  for (const extra of [{ estado: 'Cumprida' }, { estado: 'Por cumprir' }, { dataCumprimento: today() }]) {
    const res = await staff.post('/api/measures', newMeasure(extra));
    assert.equal(res.status, 422, JSON.stringify(extra));
    assert.equal(res.body.success, false);
  }
  const all = (await staff.get('/api/measures')).body.data;
  assert.ok(all.every((m) => m.estado === 'Por cumprir'));
});

test('RN02: o prazo é obrigatório e tem de ser uma data válida', async () => {
  const { prazo, ...semPrazo } = newMeasure();
  const missing = await staff.post('/api/measures', semPrazo);
  assert.equal(missing.status, 400);
  assert.equal(missing.body.message, 'O prazo da medida é obrigatório.');
  assert.equal(missing.body.errors[0].field, 'prazo');

  assert.equal((await staff.post('/api/measures', newMeasure({ prazo: null }))).status, 400);
  assert.equal((await staff.post('/api/measures', newMeasure({ prazo: '' }))).status, 400);
  assert.equal((await staff.post('/api/measures', newMeasure({ prazo: '31/12/2026' }))).status, 400);
  assert.equal((await staff.post('/api/measures', newMeasure({ prazo: '2026-02-31' }))).status, 400);
});

test('valida referências: ocorrência/aluno inexistentes, aluno fora da ocorrência, prazo anterior', async () => {
  assert.equal((await staff.post('/api/measures', newMeasure({ ocorrenciaId: 'x' }))).status, 422);
  assert.equal((await staff.post('/api/measures', newMeasure({ alunoId: 'x' }))).status, 422);
  assert.equal((await staff.post('/api/measures', newMeasure({ alunoId: other.id }))).status, 422);
  assert.equal((await staff.post('/api/measures', newMeasure({ prazo: daysFromToday(-30) }))).status, 422);
  assert.equal((await staff.post('/api/measures', newMeasure({ descricao: '' }))).status, 400);
});

test('registo de cumprimento: Por cumprir → Cumprida, uma só vez', async () => {
  const created = (await staff.post('/api/measures', newMeasure())).body.data;

  const res = await staff.patch(`/api/measures/${created.id}/complete`, { observacoes: 'Cumprida na biblioteca.' });
  assert.equal(res.status, 200);
  assert.equal(res.body.data.estado, 'Cumprida');
  assert.equal(res.body.data.dataCumprimento, today());
  assert.equal(res.body.data.situacao, 'cumprida');
  assert.ok(res.body.data.cumpridaPor);

  const again = await staff.patch(`/api/measures/${created.id}/complete`, {});
  assert.equal(again.status, 409);

  const stored = (await staff.get(`/api/measures/${created.id}`)).body.data;
  assert.equal(stored.estado, 'Cumprida');
});

test('cumprimento com data explícita: valida futuro e anterioridade à ocorrência', async () => {
  const created = (await staff.post('/api/measures', newMeasure())).body.data;
  assert.equal((await staff.patch(`/api/measures/${created.id}/complete`, { dataCumprimento: daysFromToday(2) })).status, 400);
  assert.equal((await staff.patch(`/api/measures/${created.id}/complete`, { dataCumprimento: daysFromToday(-10) })).status, 422);
  assert.equal((await staff.patch(`/api/measures/${created.id}/complete`, { dataCumprimento: 'lixo' })).status, 400);
  const ok = await staff.patch(`/api/measures/${created.id}/complete`, { dataCumprimento: daysFromToday(-1) });
  assert.equal(ok.status, 200);
  assert.equal(ok.body.data.dataCumprimento, daysFromToday(-1));
});

test('apenas utilizadores autorizados registam o cumprimento (a Direcção não)', async () => {
  const created = (await staff.post('/api/measures', newMeasure())).body.data;
  assert.equal((await direction.patch(`/api/measures/${created.id}/complete`, {})).status, 403);
  assert.equal((await t.newClient().patch(`/api/measures/${created.id}/complete`, {})).status, 401);
  assert.equal((await coordinator.patch(`/api/measures/${created.id}/complete`, {})).status, 200);
  assert.equal((await staff.patch('/api/measures/nao-existe/complete', {})).status, 404);
});

test('situação calculada: vencida, próxima do prazo e filtros', async () => {
  const soon = (await staff.post('/api/measures', newMeasure({ prazo: daysFromToday(1) }))).body.data;
  const late = (await staff.post('/api/measures', newMeasure({ prazo: daysFromToday(-1) }))).body.data;
  assert.equal(soon.situacao, 'proxima_do_prazo');
  assert.equal(late.situacao, 'vencida');
  assert.equal(late.vencida, true);
  assert.equal(late.diasRestantes, -1);

  const overdue = (await staff.get('/api/measures?situacao=vencida')).body.data;
  assert.ok(overdue.some((m) => m.id === late.id));
  assert.ok(overdue.every((m) => m.vencida));
  assert.equal((await staff.get('/api/measures?estado=Inventado')).status, 400);
  assert.equal((await staff.get('/api/measures/nao-existe')).status, 404);
});
