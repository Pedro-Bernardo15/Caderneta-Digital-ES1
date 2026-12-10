'use strict';

const { todayString, addDays } = require('../../utils/dates');

let counter = 0;
const unique = (prefix) => `${prefix} ${Date.now().toString(36)}${++counter}`;

const today = () => todayString(new Date(), 'Africa/Luanda');
const daysFromToday = (n) => addDays(today(), n);

function expectOk(res, status = 200) {
  if (res.status !== status) {
    throw new Error(`Esperado ${status}, recebido ${res.status}: ${JSON.stringify(res.body)}`);
  }
  return res.body.data;
}

/** Cria turno, curso, classe e turma através da API (como Coordenador). */
async function createAcademicBase(coordinator) {
  const turno = expectOk(await coordinator.post('/api/shifts', { nome: unique('Turno') }), 201);
  const curso = expectOk(await coordinator.post('/api/courses', { nome: unique('Curso') }), 201);
  const classe = expectOk(await coordinator.post('/api/classes', { nome: unique('Classe'), cursoId: curso.id }), 201);
  const turma = expectOk(await coordinator.post('/api/turmas', {
    nome: unique('Turma'), turnoId: turno.id, cursoId: curso.id, classeId: classe.id, anoLectivo: '2026/2027',
  }), 201);
  return { turno, curso, classe, turma };
}

async function createStudent(client, turma, overrides = {}) {
  return expectOk(await client.post('/api/students', {
    nome: unique('Aluno'),
    numeroProcesso: unique('P').replace(/\s/g, '-'),
    dataNascimento: '2010-05-20',
    genero: 'feminino',
    turmaId: turma.id,
    ...overrides,
  }), 201);
}

async function createOccurrence(client, alunoIds, overrides = {}) {
  return expectOk(await client.post('/api/occurrences', {
    titulo: unique('Ocorrência'),
    descricao: 'Descrição detalhada da ocorrência de teste.',
    data: daysFromToday(-1),
    gravidade: 'media',
    alunoIds,
    testemunhas: ['Prof. Teste'],
    ...overrides,
  }), 201);
}

module.exports = {
  unique, today, daysFromToday, expectOk,
  createAcademicBase, createStudent, createOccurrence,
};
