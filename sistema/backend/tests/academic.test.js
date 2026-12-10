'use strict';

const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { startTestApp } = require('./helpers/testApp');
const { createAcademicBase, createStudent, unique } = require('./helpers/fixtures');

let t;
let coordinator;
let base;
before(async () => {
  t = await startTestApp();
  coordinator = await t.clientFor('coordenador');
  base = await createAcademicBase(coordinator);
});
after(async () => { await t.close(); });

test('estrutura académica: turno, curso, classe e turma ficam relacionados', async () => {
  const turma = (await coordinator.get(`/api/turmas/${base.turma.id}`)).body.data;
  assert.equal(turma.turnoNome, base.turno.nome);
  assert.equal(turma.cursoNome, base.curso.nome);
  assert.equal(turma.classeNome, base.classe.nome);
  assert.equal(turma.totalAlunos, 0);
  assert.deepEqual(turma.alunos, []);
});

test('turnos e cursos duplicados devolvem 409; nome em falta devolve 400', async () => {
  assert.equal((await coordinator.post('/api/shifts', { nome: base.turno.nome.toUpperCase() })).status, 409);
  assert.equal((await coordinator.post('/api/courses', { nome: base.curso.nome })).status, 409);
  assert.equal((await coordinator.post('/api/shifts', {})).status, 400);
});

test('classe e turma validam referências inexistentes e incoerentes', async () => {
  const badClass = await coordinator.post('/api/classes', { nome: 'X', cursoId: 'nao-existe' });
  assert.equal(badClass.status, 422);

  const otherCourse = (await coordinator.post('/api/courses', { nome: unique('Outro curso') })).body.data;
  const mismatch = await coordinator.post('/api/turmas', {
    nome: unique('T'), turnoId: base.turno.id, cursoId: otherCourse.id,
    classeId: base.classe.id, anoLectivo: '2026/2027',
  });
  assert.equal(mismatch.status, 422);

  const badShift = await coordinator.post('/api/turmas', {
    nome: unique('T'), turnoId: 'nao-existe', cursoId: base.curso.id,
    classeId: base.classe.id, anoLectivo: '2026/2027',
  });
  assert.equal(badShift.status, 422);

  const badYear = await coordinator.post('/api/turmas', {
    nome: unique('T'), turnoId: base.turno.id, cursoId: base.curso.id,
    classeId: base.classe.id, anoLectivo: '2026/2030',
  });
  assert.equal(badYear.status, 422);
});

test('turma duplicada (mesmo nome, ano e turno) devolve 409; turma inexistente devolve 404', async () => {
  const dup = await coordinator.post('/api/turmas', {
    nome: base.turma.nome, turnoId: base.turno.id, cursoId: base.curso.id,
    classeId: base.classe.id, anoLectivo: '2026/2027',
  });
  assert.equal(dup.status, 409);
  assert.equal((await coordinator.get('/api/turmas/nao-existe')).status, 404);
});

test('criação de alunos: dados completos, turno derivado da turma e estado por omissão', async () => {
  const student = await createStudent(coordinator, base.turma, { nome: '  Maria Teste  ' });
  assert.equal(student.nome, 'Maria Teste');
  assert.equal(student.turnoId, base.turno.id);
  assert.equal(student.estado, 'activo');
  assert.match(student.dataRegisto, /^\d{4}-\d{2}-\d{2}$/);

  const turma = (await coordinator.get(`/api/turmas/${base.turma.id}`)).body.data;
  assert.equal(turma.totalAlunos, 1);
  assert.equal(turma.alunos[0].id, student.id);
});

test('alunos: campos obrigatórios, data inválida, turma inexistente e processo duplicado', async () => {
  const empty = await coordinator.post('/api/students', {});
  assert.equal(empty.status, 400);
  const fields = empty.body.errors.map((e) => e.field);
  for (const f of ['nome', 'numeroProcesso', 'dataNascimento', 'genero', 'turmaId']) {
    assert.ok(fields.includes(f), `falta erro para ${f}`);
  }

  const valid = { nome: 'Teste', numeroProcesso: 'NP-1', dataNascimento: '2010-01-01', genero: 'masculino', turmaId: base.turma.id };
  assert.equal((await coordinator.post('/api/students', { ...valid, dataNascimento: '2010-02-30' })).status, 400);
  assert.equal((await coordinator.post('/api/students', { ...valid, dataNascimento: '10/01/2010' })).status, 400);
  assert.equal((await coordinator.post('/api/students', { ...valid, dataNascimento: '2999-01-01' })).status, 400);
  assert.equal((await coordinator.post('/api/students', { ...valid, genero: 'x' })).status, 400);
  assert.equal((await coordinator.post('/api/students', { ...valid, turmaId: 'nao-existe' })).status, 422);

  assert.equal((await coordinator.post('/api/students', valid)).status, 201);
  assert.equal((await coordinator.post('/api/students', { ...valid, nome: 'Outro' })).status, 409);
});

test('actualização de alunos: troca de turma actualiza o turno; inexistente devolve 404', async () => {
  const otherTurno = (await coordinator.post('/api/shifts', { nome: unique('Turno B') })).body.data;
  const turmaB = (await coordinator.post('/api/turmas', {
    nome: unique('Turma B'), turnoId: otherTurno.id, cursoId: base.curso.id,
    classeId: base.classe.id, anoLectivo: '2026/2027',
  })).body.data;

  const student = await createStudent(coordinator, base.turma);
  const upd = await coordinator.put(`/api/students/${student.id}`, { turmaId: turmaB.id, estado: 'transferido' });
  assert.equal(upd.status, 200);
  assert.equal(upd.body.data.turnoId, otherTurno.id);
  assert.equal(upd.body.data.estado, 'transferido');

  assert.equal((await coordinator.put(`/api/students/${student.id}`, { nome: '' })).status, 400);
  assert.equal((await coordinator.put('/api/students/nao-existe', { nome: 'X' })).status, 404);
  assert.equal((await coordinator.get('/api/students/nao-existe')).status, 404);
});

test('listagem de alunos com filtros e paginação', async () => {
  for (let i = 0; i < 3; i += 1) await createStudent(coordinator, base.turma);
  const all = await coordinator.get(`/api/students?turmaId=${base.turma.id}`);
  assert.ok(all.body.meta.total >= 3);

  const page = await coordinator.get(`/api/students?turmaId=${base.turma.id}&limit=2&page=1`);
  assert.equal(page.body.data.length, 2);
  assert.equal(page.body.meta.limit, 2);
});
