'use strict';

const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { startTestApp } = require('./helpers/testApp');
const {
  createAcademicBase, createStudent, createOccurrence, daysFromToday,
} = require('./helpers/fixtures');

let t;
let staff;
let coordinator;
let base;
let s1;
let s2;
let s3;
before(async () => {
  t = await startTestApp();
  coordinator = await t.clientFor('coordenador');
  staff = await t.clientFor('funcionario');
  base = await createAcademicBase(coordinator);
  [s1, s2, s3] = await Promise.all([
    createStudent(coordinator, base.turma),
    createStudent(coordinator, base.turma),
    createStudent(coordinator, base.turma),
  ]);
});
after(async () => { await t.close(); });

const valid = () => ({
  titulo: 'Briga no pátio',
  descricao: 'Descrição detalhada.',
  data: daysFromToday(-2),
  gravidade: 'grave',
});

test('cria uma ocorrência com vários alunos, testemunhas e intervenientes', async () => {
  const res = await staff.post('/api/occurrences', {
    ...valid(),
    alunoIds: [s1.id, s2.id, s3.id],
    testemunhas: ['Prof. Armando', 'Prof.ª Luísa'],
    intervenientes: ['Segurança da escola'],
  });
  assert.equal(res.status, 201);
  const o = res.body.data;
  assert.equal(o.alunoIds.length, 3);
  assert.deepEqual(o.alunos.map((a) => a.id).sort(), [s1.id, s2.id, s3.id].sort());
  assert.deepEqual(o.testemunhas, ['Prof. Armando', 'Prof.ª Luísa']);
  assert.equal(o.createdBy, (await staff.get('/api/auth/me')).body.data.user.id);
  assert.ok(o.createdAt);

  const fetched = await staff.get(`/api/occurrences/${o.id}`);
  assert.equal(fetched.status, 200);
  assert.equal(fetched.body.data.alunos.length, 3);
});

test('RN01: rejeita ocorrências sem alunos (em falta, vazio ou nulo)', async () => {
  for (const body of [valid(), { ...valid(), alunoIds: [] }, { ...valid(), alunoIds: null }]) {
    const res = await staff.post('/api/occurrences', body);
    assert.equal(res.status, 400, JSON.stringify(body));
    assert.equal(res.body.success, false);
    assert.match(res.body.message, /pelo menos um aluno/);
    assert.equal(res.body.errors[0].field, 'alunoIds');
  }
  const list = await staff.get('/api/occurrences');
  assert.ok(list.body.data.every((o) => o.alunoIds.length >= 1));
});

test('rejeita alunos inexistentes e identificadores inválidos sem gravar nada', async () => {
  const before = (await staff.get('/api/occurrences')).body.meta.total;
  const ghost = await staff.post('/api/occurrences', { ...valid(), alunoIds: [s1.id, 'nao-existe'] });
  assert.equal(ghost.status, 422);
  const wrongType = await staff.post('/api/occurrences', { ...valid(), alunoIds: [123] });
  assert.equal(wrongType.status, 400);
  assert.equal((await staff.get('/api/occurrences')).body.meta.total, before);
});

test('valida campos obrigatórios, datas e gravidade', async () => {
  const empty = await staff.post('/api/occurrences', {});
  assert.equal(empty.status, 400);
  const fields = empty.body.errors.map((e) => e.field);
  for (const f of ['titulo', 'descricao', 'data', 'gravidade', 'alunoIds']) assert.ok(fields.includes(f), f);

  const base_ = { ...valid(), alunoIds: [s1.id] };
  assert.equal((await staff.post('/api/occurrences', { ...base_, data: '2026-13-45' })).status, 400);
  assert.equal((await staff.post('/api/occurrences', { ...base_, data: 'ontem' })).status, 400);
  assert.equal((await staff.post('/api/occurrences', { ...base_, data: daysFromToday(3) })).status, 400);
  assert.equal((await staff.post('/api/occurrences', { ...base_, gravidade: 'altissima' })).status, 400);
});

test('actualização: mantém RN01 e protege alunos com medidas', async () => {
  const o = await createOccurrence(coordinator, [s1.id, s2.id]);

  assert.equal((await staff.put(`/api/occurrences/${o.id}`, { alunoIds: [] })).status, 400);
  const ok = await staff.put(`/api/occurrences/${o.id}`, { titulo: 'Título novo', alunoIds: [s1.id, s2.id, s3.id] });
  assert.equal(ok.status, 200);
  assert.equal(ok.body.data.alunoIds.length, 3);

  await coordinator.post('/api/measures', {
    ocorrenciaId: o.id, alunoId: s3.id, descricao: 'Advertência', prazo: daysFromToday(4),
  });
  const blocked = await staff.put(`/api/occurrences/${o.id}`, { alunoIds: [s1.id, s2.id] });
  assert.equal(blocked.status, 409);

  assert.equal((await staff.put('/api/occurrences/nao-existe', { titulo: 'X' })).status, 404);
  assert.equal((await staff.put(`/api/occurrences/${o.id}`, {})).status, 400);
});

test('listagem filtra por aluno, gravidade e turma', async () => {
  const solo = await createOccurrence(coordinator, [s1.id], { gravidade: 'muito_grave' });

  const byStudent = (await staff.get(`/api/occurrences?alunoId=${s1.id}`)).body.data;
  assert.ok(byStudent.some((o) => o.id === solo.id));
  assert.ok(byStudent.every((o) => o.alunoIds.includes(s1.id)));

  const bySeverity = (await staff.get('/api/occurrences?gravidade=muito_grave')).body.data;
  assert.ok(bySeverity.every((o) => o.gravidade === 'muito_grave'));

  const byTurma = (await staff.get(`/api/occurrences?turmaId=${base.turma.id}`)).body.data;
  assert.ok(byTurma.length >= 1);
  assert.equal((await staff.get('/api/occurrences?de=lixo')).status, 400);
  assert.equal((await staff.get('/api/occurrences/nao-existe')).status, 404);
});

test('alunos inactivos ou transferidos não recebem novas ocorrências, mas o histórico mantém-se', async () => {
  const student = await createStudent(coordinator, base.turma);

  await coordinator.put(`/api/students/${student.id}`, { estado: 'inactivo' });
  const inactive = await staff.post('/api/occurrences', { ...valid(), alunoIds: [student.id] });
  assert.equal(inactive.status, 422);
  assert.match(inactive.body.message, /alunos activos/);

  await coordinator.put(`/api/students/${student.id}`, { estado: 'transferido' });
  const transferred = await staff.post('/api/occurrences', { ...valid(), alunoIds: [student.id] });
  assert.equal(transferred.status, 422);

  // A ocorrência criada enquanto o aluno estava activo continua editável.
  await coordinator.put(`/api/students/${student.id}`, { estado: 'activo' });
  const created = await staff.post('/api/occurrences', { ...valid(), alunoIds: [student.id] });
  assert.equal(created.status, 201);
  await coordinator.put(`/api/students/${student.id}`, { estado: 'transferido' });
  const edit = await staff.put(`/api/occurrences/${created.body.data.id}`, { titulo: 'Título corrigido' });
  assert.equal(edit.status, 200);

  // Mas não pode ser acrescentado a outra ocorrência.
  const other = await createOccurrence(coordinator, [s1.id]);
  const add = await staff.put(`/api/occurrences/${other.id}`, { alunoIds: [s1.id, student.id] });
  assert.equal(add.status, 422);
});
