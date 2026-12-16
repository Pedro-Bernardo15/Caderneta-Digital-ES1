'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { startTestApp } = require('./helpers/testApp');
const { createApp } = require('../createApp');
const { createConfig } = require('../config/config');
const { createAcademicBase, createStudent, createOccurrence, expectOk, daysFromToday } = require('./helpers/fixtures');
const { seedDatabase } = require('../services/seed.service');

const tempDir = () => fs.mkdtempSync(path.join(os.tmpdir(), 'caderneta-persist-'));

test('no primeiro arranque cria a pasta data, o database.json e as contas de demonstração', async () => {
  const dir = tempDir();
  const dbPath = path.join(dir, 'ainda', 'nao', 'existe', 'database.json');
  assert.ok(!fs.existsSync(path.dirname(dbPath)));

  const t = await startTestApp({ dbPath });
  try {
    assert.ok(fs.existsSync(dbPath), 'database.json criado');
    const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
    assert.deepEqual(db.users.map((u) => u.role).sort(), ['coordenador', 'direcao', 'funcionario']);
    assert.ok(Array.isArray(db.students) && Array.isArray(db.notifications));
  } finally {
    await t.close();
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('os dados permanecem guardados depois de reiniciar o servidor', async () => {
  const dir = tempDir();
  const dbPath = path.join(dir, 'data', 'database.json');
  let ids;

  const first = await startTestApp({ dbPath });
  try {
    const coordinator = await first.clientFor('coordenador');
    const base = await createAcademicBase(coordinator);
    const student = await createStudent(coordinator, base.turma, { nome: 'Aluno Persistente' });
    const occurrence = await createOccurrence(coordinator, [student.id]);
    const measure = expectOk(await coordinator.post('/api/measures', {
      ocorrenciaId: occurrence.id, alunoId: student.id, descricao: 'Medida persistente', prazo: daysFromToday(7),
    }), 201);
    await coordinator.patch(`/api/measures/${measure.id}/complete`, {});
    ids = { student: student.id, occurrence: occurrence.id, measure: measure.id };
  } finally {
    await first.close();
  }

  // "Reinício": nova instância sobre o mesmo ficheiro.
  const second = await startTestApp({ dbPath });
  try {
    const coordinator = await second.clientFor('coordenador'); // a conta sobreviveu
    const student = expectOk(await coordinator.get(`/api/students/${ids.student}`));
    assert.equal(student.nome, 'Aluno Persistente');
    const occurrence = expectOk(await coordinator.get(`/api/occurrences/${ids.occurrence}`));
    assert.deepEqual(occurrence.alunoIds, [ids.student]);
    const measure = expectOk(await coordinator.get(`/api/measures/${ids.measure}`));
    assert.equal(measure.estado, 'Cumprida');

    const history = expectOk(await coordinator.get(`/api/students/${ids.student}/history`));
    assert.equal(history.medidas.length, 1);

    // Não recria as contas nem os dados: continua a haver exactamente 3 utilizadores.
    assert.equal(second.app.db.collection('users').count(), 3);
  } finally {
    await second.close();
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('uma operação que falha não deixa dados parciais (rollback transaccional)', async () => {
  const dir = tempDir();
  const t = await startTestApp({ dbPath: path.join(dir, 'data', 'database.json') });
  try {
    const { db } = t.app;
    const before = fs.readFileSync(t.dbPath, 'utf8');
    assert.throws(() => db.transaction(() => {
      db.collection('shifts').insert({ id: 'x', nome: 'Fantasma' });
      throw new Error('falha a meio');
    }), /falha a meio/);
    assert.equal(db.collection('shifts').count(), 0, 'memória restaurada');
    assert.equal(fs.readFileSync(t.dbPath, 'utf8'), before, 'ficheiro intacto');
    assert.throws(() => db.collection('shifts').insert({ id: 'y' }), /fora de uma transacção/);
  } finally {
    await t.close();
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('um database.json corrompido impede o arranque em vez de ser sobrescrito', () => {
  const dir = tempDir();
  const dbPath = path.join(dir, 'database.json');
  fs.writeFileSync(dbPath, '{ isto não é json');
  try {
    assert.throws(
      () => createApp({ config: createConfig({ dbPath, logLevel: 'silent' }) }),
      /não contém JSON válido/,
    );
    assert.equal(fs.readFileSync(dbPath, 'utf8'), '{ isto não é json', 'ficheiro preservado');
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('os dados de demonstração são criados apenas no primeiro arranque e são consistentes', async () => {
  const dir = tempDir();
  const dbPath = path.join(dir, 'data', 'database.json');
  const first = await startTestApp({ dbPath, seedDemoData: true });
  let counts;
  try {
    const coordinator = await first.clientFor('coordenador');
    const students = expectOk(await coordinator.get('/api/students'));
    assert.ok(students.length >= 10);
    assert.ok(students.every((s) => s.numeroProcesso.startsWith('DEMO-')));

    const measures = expectOk(await coordinator.get('/api/measures'));
    assert.ok(measures.some((m) => m.estado === 'Cumprida'));
    assert.ok(measures.some((m) => m.situacao === 'vencida'));
    assert.ok(measures.some((m) => m.situacao === 'proxima_do_prazo'));

    // Cada ocorrência de demonstração respeita RN01 e cada medida RN02.
    const occurrences = expectOk(await coordinator.get('/api/occurrences'));
    assert.ok(occurrences.some((o) => o.alunoIds.length > 1));
    assert.ok(occurrences.every((o) => o.alunoIds.length >= 1));
    assert.ok(measures.every((m) => m.prazo));
    counts = { students: students.length, occurrences: occurrences.length };
  } finally {
    await first.close();
  }

  const second = await startTestApp({ dbPath, seedDemoData: true });
  try {
    const coordinator = await second.clientFor('coordenador');
    assert.equal(expectOk(await coordinator.get('/api/students')).length, counts.students);
    assert.equal(expectOk(await coordinator.get('/api/occurrences')).length, counts.occurrences);
  } finally {
    await second.close();
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('semear duas vezes não duplica contas nem dados de demonstração', async () => {
  const t = await startTestApp({ seedDemoData: true });
  try {
    const { db, config } = t.app;
    const snapshot = () => ({
      users: db.collection('users').count(),
      students: db.collection('students').count(),
      turmas: db.collection('turmas').count(),
      occurrences: db.collection('occurrences').count(),
      measures: db.collection('measures').count(),
    });

    const before = snapshot();
    assert.equal(before.users, 3, 'as três contas de demonstração');
    assert.ok(before.students > 0, 'os dados de demonstração foram criados');

    // Simula um segundo arranque que volta a correr a semente do zero.
    seedDatabase({ db, config, clock: { now: () => new Date() }, withDemoData: true });
    assert.deepEqual(snapshot(), before);
  } finally {
    await t.close();
  }
});
