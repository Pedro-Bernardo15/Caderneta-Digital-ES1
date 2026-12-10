'use strict';

const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { startTestApp } = require('./helpers/testApp');
const {
  createAcademicBase, createStudent, daysFromToday, expectOk, unique,
} = require('./helpers/fixtures');

let t;
let coordinator;
let student;
let other;
let guardian;
before(async () => {
  t = await startTestApp();
  coordinator = await t.clientFor('coordenador');
  const base = await createAcademicBase(coordinator);
  student = await createStudent(coordinator, base.turma);
  other = await createStudent(coordinator, base.turma);
  guardian = expectOk(await coordinator.post('/api/guardians', {
    nome: unique('Encarregado'), contacto: '+244 900 123 456', email: 'enc@exemplo.test', observacoes: 'Prefere SMS.',
  }), 201);
});
after(async () => { await t.close(); });

test('encarregados: validação de campos, email e contacto', async () => {
  assert.equal((await coordinator.post('/api/guardians', {})).status, 400);
  assert.equal((await coordinator.post('/api/guardians', { nome: 'X', contacto: 'abc' })).status, 400);
  assert.equal((await coordinator.post('/api/guardians', { nome: 'X', contacto: '900000000', email: 'invalido' })).status, 400);
  assert.equal((await coordinator.post('/api/guardians', { nome: 'X', contacto: '900000000' })).status, 201);
});

test('associa encarregado a aluno com parentesco; duplicados e inexistentes são rejeitados', async () => {
  const link = await coordinator.post(`/api/students/${student.id}/guardians`, {
    encarregadoId: guardian.id, parentesco: 'Pai',
  });
  assert.equal(link.status, 201);
  assert.equal(link.body.data.parentesco, 'Pai');

  assert.equal((await coordinator.post(`/api/students/${student.id}/guardians`, {
    encarregadoId: guardian.id, parentesco: 'Pai',
  })).status, 409);
  assert.equal((await coordinator.post(`/api/students/${student.id}/guardians`, {
    encarregadoId: 'nao-existe', parentesco: 'Tio',
  })).status, 422);
  assert.equal((await coordinator.post('/api/students/nao-existe/guardians', {
    encarregadoId: guardian.id, parentesco: 'Tio',
  })).status, 404);
  assert.equal((await coordinator.post(`/api/students/${other.id}/guardians`, {
    encarregadoId: guardian.id,
  })).status, 400);

  const listed = (await coordinator.get(`/api/guardians?alunoId=${student.id}`)).body.data;
  assert.equal(listed.length, 1);
  assert.equal(listed[0].alunos[0].alunoNome, student.nome);
  assert.equal((await coordinator.get(`/api/students/${student.id}/guardians`)).body.data.length, 1);
});

test('contactos: registo, validações e regra de associação ao aluno', async () => {
  const valid = {
    alunoId: student.id, encarregadoId: guardian.id, data: daysFromToday(-1),
    meioContacto: 'telefone', resumo: 'Informado do ocorrido.',
  };
  const created = await coordinator.post('/api/contacts', valid);
  assert.equal(created.status, 201);
  assert.equal(created.body.data.encarregadoNome, guardian.nome);
  assert.equal(created.body.data.createdBy, (await coordinator.get('/api/auth/me')).body.data.user.id);

  assert.equal((await coordinator.post('/api/contacts', {})).status, 400);
  assert.equal((await coordinator.post('/api/contacts', { ...valid, data: '2026-99-99' })).status, 400);
  assert.equal((await coordinator.post('/api/contacts', { ...valid, data: daysFromToday(5) })).status, 400);
  assert.equal((await coordinator.post('/api/contacts', { ...valid, meioContacto: 'pombo-correio' })).status, 400);
  assert.equal((await coordinator.post('/api/contacts', { ...valid, alunoId: 'x' })).status, 422);
  assert.equal((await coordinator.post('/api/contacts', { ...valid, encarregadoId: 'x' })).status, 422);
  // Encarregado não associado a este aluno.
  assert.equal((await coordinator.post('/api/contacts', { ...valid, alunoId: other.id })).status, 422);

  const list = await coordinator.get(`/api/students/${student.id}/contacts`);
  assert.equal(list.body.data.length, 1);
  assert.equal((await coordinator.get('/api/students/nao-existe/contacts')).status, 404);
});

test('reuniões: agendamento, actualização e regras de estado', async () => {
  const body = {
    alunoIds: [student.id, other.id], data: `${daysFromToday(4)}T14:00`,
    objectivo: 'Acompanhamento disciplinar', participantes: ['Coordenador', 'Encarregado'],
  };
  const created = await coordinator.post('/api/meetings', body);
  assert.equal(created.status, 201);
  assert.equal(created.body.data.estado, 'Agendada');
  assert.equal(created.body.data.alunos.length, 2);

  assert.equal((await coordinator.post('/api/meetings', { ...body, alunoIds: [] })).status, 400);
  assert.equal((await coordinator.post('/api/meetings', { ...body, alunoIds: ['x'] })).status, 422);
  assert.equal((await coordinator.post('/api/meetings', { ...body, data: '2026-02-30' })).status, 400);
  assert.equal((await coordinator.post('/api/meetings', { ...body, estado: 'Realizada' })).status, 422);

  const id = created.body.data.id;
  const upd = await coordinator.put(`/api/meetings/${id}`, { estado: 'Cancelada', observacoes: 'Reagendar.' });
  assert.equal(upd.status, 200);
  assert.equal(upd.body.data.estado, 'Cancelada');
  assert.equal((await coordinator.put(`/api/meetings/${id}`, {})).status, 400);
  assert.equal((await coordinator.put('/api/meetings/nao-existe', { objectivo: 'X' })).status, 404);

  const past = await coordinator.post('/api/meetings', { ...body, data: daysFromToday(-2), estado: 'Realizada' });
  assert.equal(past.status, 201);

  const filtered = (await coordinator.get(`/api/meetings?alunoId=${other.id}&estado=Cancelada`)).body.data;
  assert.ok(filtered.every((m) => m.estado === 'Cancelada'));
});
