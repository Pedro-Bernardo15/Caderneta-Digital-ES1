'use strict';

const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { startTestApp } = require('./helpers/testApp');
const {
  createAcademicBase, createStudent, createOccurrence, daysFromToday, expectOk, unique,
} = require('./helpers/fixtures');

let t;
let coordinator;
let direction;
let staff;
let base;
let turmaB;

before(async () => {
  t = await startTestApp();
  coordinator = await t.clientFor('coordenador');
  direction = await t.clientFor('direcao');
  staff = await t.clientFor('funcionario');
  base = await createAcademicBase(coordinator);
  turmaB = expectOk(await coordinator.post('/api/turmas', {
    nome: unique('Turma B'), turnoId: base.turno.id, cursoId: base.curso.id,
    classeId: base.classe.id, anoLectivo: '2026/2027',
  }), 201);

  const a1 = await createStudent(coordinator, base.turma);
  const a2 = await createStudent(coordinator, base.turma);
  const b1 = await createStudent(coordinator, turmaB);
  await createStudent(coordinator, turmaB);

  const o1 = await createOccurrence(coordinator, [a1.id, a2.id], { gravidade: 'grave', data: daysFromToday(-5) });
  await createOccurrence(coordinator, [a1.id], { gravidade: 'leve', data: daysFromToday(-4) });
  // Ocorrência com alunos de duas turmas: conta uma vez em cada turma e uma vez no total.
  const o3 = await createOccurrence(coordinator, [a2.id, b1.id], { gravidade: 'grave', data: daysFromToday(-3) });

  const m1 = expectOk(await coordinator.post('/api/measures', {
    ocorrenciaId: o1.id, alunoId: a1.id, descricao: 'M1', prazo: daysFromToday(10),
  }), 201);
  expectOk(await coordinator.post('/api/measures', {
    ocorrenciaId: o1.id, alunoId: a2.id, descricao: 'M2', prazo: daysFromToday(-1),
  }), 201);
  expectOk(await coordinator.post('/api/measures', {
    ocorrenciaId: o3.id, alunoId: b1.id, descricao: 'M3', prazo: daysFromToday(8),
  }), 201);
  await coordinator.patch(`/api/measures/${m1.id}/complete`, {});
});
after(async () => { await t.close(); });

test('RN05/RN06: relatórios protegidos — 401 sem sessão, 403 ao Funcionário, 200 a Coordenador e Direcção', async () => {
  const paths = ['/api/reports/occurrences-by-class', '/api/reports/measures', '/api/reports/summary'];
  for (const path of paths) {
    assert.equal((await t.newClient().get(path)).status, 401, `${path} sem sessão`);
    assert.equal((await staff.get(path)).status, 403, `${path} funcionário`);
    assert.equal((await coordinator.get(path)).status, 200, `${path} coordenador`);
    assert.equal((await direction.get(path)).status, 200, `${path} direcção`);
  }
});

test('ocorrências e alunos por turma, com distribuição por gravidade', async () => {
  const report = (await coordinator.get('/api/reports/occurrences-by-class')).body.data;
  const rowA = report.turmas.find((r) => r.turmaId === base.turma.id);
  const rowB = report.turmas.find((r) => r.turmaId === turmaB.id);

  assert.equal(rowA.totalAlunos, 2);
  assert.equal(rowA.totalOcorrencias, 3);
  assert.deepEqual(rowA.ocorrenciasPorGravidade, { leve: 1, media: 0, grave: 2, muito_grave: 0 });
  assert.equal(rowB.totalAlunos, 2);
  assert.equal(rowB.totalOcorrencias, 1);
  assert.equal(rowB.alunosEnvolvidos, 1);

  // 3 ocorrências distintas no total (a que envolve duas turmas conta uma vez).
  assert.equal(report.totais.totalOcorrencias, 3);
  assert.equal(report.totais.totalAlunos, 4);
  assert.deepEqual(report.totais.ocorrenciasPorGravidade, { leve: 1, media: 0, grave: 2, muito_grave: 0 });

  const classe = report.classes.find((c) => c.classeId === base.classe.id);
  assert.equal(classe.totalTurmas, 2);
  assert.equal(classe.totalOcorrencias, 3);
});

test('os relatórios aceitam filtros por período e validam datas', async () => {
  const recent = (await coordinator.get(`/api/reports/occurrences-by-class?de=${daysFromToday(-4)}`)).body.data;
  assert.equal(recent.totais.totalOcorrencias, 2);
  assert.equal((await coordinator.get('/api/reports/occurrences-by-class?de=lixo')).status, 400);
});

test('medidas por cumprir, cumpridas e vencidas', async () => {
  const report = (await direction.get('/api/reports/measures')).body.data;
  assert.equal(report.totais.total, 3);
  assert.equal(report.totais.cumpridas, 1);
  assert.equal(report.totais.porCumprir, 2);
  assert.equal(report.totais.vencidas, 1);
  assert.equal(report.totais.taxaCumprimento, 33.3);
  assert.equal(report.medidasVencidas.length, 1);
  assert.equal(report.medidasVencidas[0].descricao, 'M2');

  const rowA = report.porTurma.find((r) => r.turmaId === base.turma.id);
  assert.equal(rowA.total, 2);
  assert.equal(rowA.cumpridas, 1);
});

test('indicadores gerais', async () => {
  const s = (await coordinator.get('/api/reports/summary')).body.data;
  assert.equal(s.totalAlunos, 4);
  assert.equal(s.totalTurmas, 2);
  assert.equal(s.totalOcorrencias, 3);
  assert.equal(s.alunosComOcorrencias, 3);
  assert.equal(s.totalMedidas, 3);
  assert.equal(s.medidasCumpridas, 1);
  assert.equal(s.medidasPorCumprir, 2);
  assert.equal(s.medidasVencidas, 1);
  assert.equal(s.ocorrenciasUltimos30Dias, 3);
});
