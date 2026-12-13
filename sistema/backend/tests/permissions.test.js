'use strict';

const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { startTestApp } = require('./helpers/testApp');
const { createAcademicBase, createStudent, createOccurrence, unique, daysFromToday } = require('./helpers/fixtures');

let t;
let coordinator;
let direction;
let staff;
let base;
let student;
let occurrence;

before(async () => {
  t = await startTestApp();
  coordinator = await t.clientFor('coordenador');
  direction = await t.clientFor('direcao');
  staff = await t.clientFor('funcionario');
  base = await createAcademicBase(coordinator);
  student = await createStudent(coordinator, base.turma);
  occurrence = await createOccurrence(coordinator, [student.id]);
});
after(async () => { await t.close(); });

const forbidden = (res, label) => {
  assert.equal(res.status, 403, label);
  assert.equal(res.body.success, false, label);
};

test('RN04: apenas o Coordenador gere utilizadores', async () => {
  for (const client of [direction, staff]) {
    forbidden(await client.get('/api/users'), 'listar');
    forbidden(await client.post('/api/users', {
      nome: 'X', username: 'xx1', password: 'Segura#123', role: 'funcionario',
    }), 'criar');
    forbidden(await client.put(`/api/users/${student.id}`, { nome: 'Y' }), 'alterar');
  }
  assert.equal((await coordinator.get('/api/users')).status, 200);
});

test('RN05: a Direcção lê turmas, alunos, ocorrências, histórico e relatórios', async () => {
  for (const path of [
    '/api/turmas', `/api/turmas/${base.turma.id}`, '/api/students', `/api/students/${student.id}`,
    `/api/students/${student.id}/history`, '/api/occurrences', `/api/occurrences/${occurrence.id}`,
    '/api/reports/occurrences-by-class', '/api/reports/measures', '/api/reports/summary',
  ]) {
    assert.equal((await direction.get(path)).status, 200, path);
  }
});

test('RN05: a Direcção não pode criar nem editar registos', async () => {
  forbidden(await direction.post('/api/turmas', {
    nome: unique('T'), turnoId: base.turno.id, cursoId: base.curso.id, classeId: base.classe.id, anoLectivo: '2026',
  }), 'turma');
  forbidden(await direction.post('/api/students', {}), 'aluno');
  forbidden(await direction.put(`/api/students/${student.id}`, { nome: 'Novo' }), 'editar aluno');
  forbidden(await direction.post('/api/occurrences', {}), 'ocorrência');
  forbidden(await direction.put(`/api/occurrences/${occurrence.id}`, { titulo: 'Novo' }), 'editar ocorrência');
  forbidden(await direction.post('/api/measures', {}), 'medida');
  forbidden(await direction.post('/api/shifts', { nome: 'X' }), 'turno');
  forbidden(await direction.post('/api/guardians', {}), 'encarregado');
  forbidden(await direction.post('/api/contacts', {}), 'contacto');
  forbidden(await direction.post('/api/meetings', {}), 'reunião');
});

test('RN06: o Funcionário consulta turmas e alunos, mas só o Coordenador os cria e altera', async () => {
  forbidden(await staff.post('/api/turmas', {
    nome: unique('Turma F'), turnoId: base.turno.id, cursoId: base.curso.id,
    classeId: base.classe.id, anoLectivo: '2026/2027',
  }), 'criar turma');
  forbidden(await staff.post('/api/students', {
    nome: unique('Aluno F'), numeroProcesso: unique('PF'), dataNascimento: '2010-05-20',
    genero: 'feminino', turmaId: base.turma.id,
  }), 'criar aluno');
  forbidden(await staff.put(`/api/students/${student.id}`, { nome: 'Alterado' }), 'editar aluno');

  assert.equal((await staff.get('/api/turmas')).status, 200);
  assert.equal((await staff.get(`/api/turmas/${base.turma.id}`)).status, 200);
  assert.equal((await staff.get('/api/students')).status, 200);
  assert.equal((await staff.get(`/api/students/${student.id}`)).status, 200);

  const ocorrencia = await createOccurrence(staff, [student.id]);
  const medida = await staff.post('/api/measures', {
    ocorrenciaId: ocorrencia.id, alunoId: student.id, descricao: 'Advertência', prazo: daysFromToday(5),
  });
  assert.equal(medida.status, 201);
  assert.equal((await staff.patch(`/api/measures/${medida.body.data.id}/complete`, {})).status, 200);
  assert.equal((await staff.get(`/api/students/${student.id}/history`)).status, 200);
});

test('RN06: o Funcionário não pode gerir utilizadores nem consultar relatórios', async () => {
  forbidden(await staff.get('/api/users'), 'utilizadores');
  forbidden(await staff.get('/api/reports/occurrences-by-class'), 'relatório por turma');
  forbidden(await staff.get('/api/reports/measures'), 'relatório de medidas');
  forbidden(await staff.get('/api/reports/summary'), 'indicadores');
});

test('RN07: contactos e encarregados são geridos apenas pelo Coordenador', async () => {
  forbidden(await staff.post('/api/guardians', { nome: 'E', contacto: '900000000' }), 'encarregado');
  forbidden(await staff.post('/api/contacts', {}), 'contacto');
  forbidden(await staff.post('/api/meetings', {}), 'reunião');
});

test('RN06/RN07: o Funcionário não lê encarregados, contactos nem reuniões', async () => {
  for (const path of [
    '/api/guardians',
    `/api/students/${student.id}/guardians`,
    `/api/students/${student.id}/contacts`,
    '/api/meetings',
  ]) {
    forbidden(await staff.get(path), path);
  }

  // Coordenador e Direcção mantêm a leitura do acompanhamento.
  for (const client of [coordinator, direction]) {
    assert.equal((await client.get('/api/guardians')).status, 200);
    assert.equal((await client.get(`/api/students/${student.id}/guardians`)).status, 200);
    assert.equal((await client.get(`/api/students/${student.id}/contacts`)).status, 200);
    assert.equal((await client.get('/api/meetings')).status, 200);
  }
});

test('RN03: o perfil enviado pelo cliente é ignorado (a autoridade é o backend)', async () => {
  const res = await staff.post('/api/users', {
    nome: 'Intruso', username: 'intruso1', password: 'Segura#123', role: 'coordenador',
  });
  assert.equal(res.status, 403);
  // Cabeçalhos e cookies forjados também não elevam privilégios.
  staff.cookie = `${staff.cookie}; role=coordenador`;
  forbidden(await staff.get('/api/users'), 'cookie role forjada');
});

test('dois perfis diferentes têm sessões independentes', async () => {
  assert.equal((await direction.get('/api/auth/me')).body.data.user.role, 'direcao');
  assert.equal((await coordinator.get('/api/auth/me')).body.data.user.role, 'coordenador');
});
