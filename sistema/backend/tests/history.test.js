'use strict';

const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { startTestApp } = require('./helpers/testApp');
const {
  createAcademicBase, createStudent, createOccurrence, daysFromToday, expectOk, unique,
} = require('./helpers/fixtures');

let t;
let coordinator;
let staff;
let direction;
let base;
let student;
let peer;
let guardian;
let measureDone;
let measurePending;

before(async () => {
  t = await startTestApp();
  coordinator = await t.clientFor('coordenador');
  staff = await t.clientFor('funcionario');
  direction = await t.clientFor('direcao');
  base = await createAcademicBase(coordinator);
  student = await createStudent(coordinator, base.turma, { nome: 'Aluno Histórico' });
  peer = await createStudent(coordinator, base.turma, { nome: 'Colega Envolvido' });

  // Criadas fora de ordem cronológica de propósito.
  const recent = await createOccurrence(coordinator, [student.id, peer.id], {
    titulo: 'Ocorrência recente', data: daysFromToday(-2), gravidade: 'grave',
  });
  const old = await createOccurrence(coordinator, [student.id], {
    titulo: 'Ocorrência antiga', data: daysFromToday(-20), gravidade: 'leve',
  });
  await createOccurrence(coordinator, [peer.id], { titulo: 'Só do colega' });

  measureDone = expectOk(await staff.post('/api/measures', {
    ocorrenciaId: old.id, alunoId: student.id, descricao: 'Advertência', prazo: daysFromToday(-15),
  }), 201);
  await staff.patch(`/api/measures/${measureDone.id}/complete`, { dataCumprimento: daysFromToday(-16) });
  measurePending = expectOk(await staff.post('/api/measures', {
    ocorrenciaId: recent.id, alunoId: student.id, descricao: 'Suspensão', prazo: daysFromToday(6),
  }), 201);

  guardian = expectOk(await coordinator.post('/api/guardians', {
    nome: unique('Encarregado'), contacto: '+244 900 111 222', email: 'enc@exemplo.test',
  }), 201);
  expectOk(await coordinator.post(`/api/students/${student.id}/guardians`, {
    encarregadoId: guardian.id, parentesco: 'Mãe',
  }), 201);
  expectOk(await coordinator.post('/api/contacts', {
    alunoId: student.id, encarregadoId: guardian.id, data: daysFromToday(-1),
    meioContacto: 'telefone', resumo: 'Informada da ocorrência.',
  }), 201);
  expectOk(await coordinator.post('/api/meetings', {
    alunoIds: [student.id], data: `${daysFromToday(3)}T09:30`, objectivo: 'Reunião disciplinar',
    participantes: ['Coordenador'],
  }), 201);
});
after(async () => { await t.close(); });

test('o histórico reúne tudo num único resultado', async () => {
  const res = await coordinator.get(`/api/students/${student.id}/history`);
  assert.equal(res.status, 200);
  const h = res.body.data;

  assert.equal(h.aluno.nome, 'Aluno Histórico');
  assert.equal(h.aluno.numeroProcesso, student.numeroProcesso);
  assert.equal(h.turma.nome, base.turma.nome);
  assert.equal(h.turma.curso, base.curso.nome);
  assert.equal(h.turno.nome, base.turno.nome);

  assert.equal(h.ocorrencias.length, 2);
  for (const o of h.ocorrencias) {
    assert.ok(o.descricao);
    assert.ok(o.gravidade);
    assert.ok(Array.isArray(o.medidas));
  }
  assert.equal(h.medidas.length, 2);
  const pending = h.medidas.find((m) => m.id === measurePending.id);
  assert.equal(pending.estado, 'Por cumprir');
  assert.equal(pending.prazo, daysFromToday(6));
  assert.equal(h.medidas.find((m) => m.id === measureDone.id).estado, 'Cumprida');

  assert.equal(h.encarregados.length, 1);
  assert.equal(h.encarregados[0].parentesco, 'Mãe');
  assert.equal(h.contactos.length, 1);
  assert.equal(h.contactos[0].encarregadoNome, guardian.nome);
  assert.equal(h.reunioes.length, 1);

  assert.equal(h.resumo.totalOcorrencias, 2);
  assert.equal(h.resumo.medidasPorCumprir, 1);
  assert.equal(h.resumo.medidasCumpridas, 1);
});

test('o Funcionário recebe o histórico operacional sem dados de acompanhamento', async () => {
  const res = await staff.get(`/api/students/${student.id}/history`);
  assert.equal(res.status, 200);
  const h = res.body.data;

  assert.equal(h.ocorrencias.length, 2);
  assert.equal(h.medidas.length, 2);
  assert.ok(!('encarregados' in h), 'sem encarregados');
  assert.ok(!('contactos' in h), 'sem contactos');
  assert.ok(!('reunioes' in h), 'sem reuniões');
  assert.ok(!('totalContactos' in h.resumo), 'sem contagem de contactos');
  assert.ok(!('totalReunioes' in h.resumo), 'sem contagem de reuniões');
  assert.ok(h.cronologia.every((e) => e.tipo !== 'contacto' && e.tipo !== 'reuniao'));
});

test('o histórico está ordenado cronologicamente (mais antigo primeiro) e suporta ordem inversa', async () => {
  const h = (await coordinator.get(`/api/students/${student.id}/history`)).body.data;
  assert.deepEqual(h.ocorrencias.map((o) => o.titulo), ['Ocorrência antiga', 'Ocorrência recente']);

  const dates = h.cronologia.map((e) => e.data);
  assert.deepEqual(dates, [...dates].sort());
  assert.deepEqual(
    new Set(h.cronologia.map((e) => e.tipo)),
    new Set(['ocorrencia', 'medida_aplicada', 'medida_cumprida', 'contacto', 'reuniao']),
  );

  const desc = (await coordinator.get(`/api/students/${student.id}/history?ordem=desc`)).body.data;
  assert.deepEqual(desc.ocorrencias.map((o) => o.titulo), ['Ocorrência recente', 'Ocorrência antiga']);
});

test('o histórico só inclui dados do próprio aluno e identifica os outros envolvidos', async () => {
  const h = (await coordinator.get(`/api/students/${student.id}/history`)).body.data;
  assert.ok(h.ocorrencias.every((o) => !o.titulo.includes('Só do colega')));
  const recent = h.ocorrencias.find((o) => o.titulo === 'Ocorrência recente');
  assert.deepEqual(recent.outrosAlunos.map((a) => a.id), [peer.id]);

  const peerHistory = (await coordinator.get(`/api/students/${peer.id}/history`)).body.data;
  assert.equal(peerHistory.ocorrencias.length, 2);
  assert.equal(peerHistory.medidas.length, 0);
  assert.equal(peerHistory.reunioes.length, 0);
});

test('a Direcção consulta o histórico; aluno inexistente devolve 404', async () => {
  assert.equal((await direction.get(`/api/students/${student.id}/history`)).status, 200);
  assert.equal((await staff.get('/api/students/nao-existe/history')).status, 404);
});
