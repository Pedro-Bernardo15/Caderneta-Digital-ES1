'use strict';

const { MEASURE_STATUS, MEASURE_SITUATIONS } = require('../config/constants');
const { todayString, daysBetween } = require('../utils/dates');

/**
 * Transforma registos persistidos em objectos de resposta (juntando nomes
 * relacionados e campos calculados como a situação de uma medida).
 */
function createPresenters({ db, config, clock }) {
  const students = db.collection('students');
  const turmas = db.collection('turmas');
  const shifts = db.collection('shifts');
  const courses = db.collection('courses');
  const classes = db.collection('classes');
  const measures = db.collection('measures');
  const occurrences = db.collection('occurrences');
  const users = db.collection('users');

  const today = () => todayString(clock.now(), config.timezone);
  const nameOf = (collection, id) => {
    const record = collection.findById(id);
    return record ? record.nome : null;
  };

  /** Situação face ao prazo: cumprida, vencida, próxima do prazo ou no prazo. */
  function measureSituation(measure, todayStr = today()) {
    if (measure.estado === MEASURE_STATUS.DONE) {
      return { situacao: MEASURE_SITUATIONS.DONE, diasRestantes: null };
    }
    const diasRestantes = daysBetween(todayStr, measure.prazo);
    if (diasRestantes < 0) return { situacao: MEASURE_SITUATIONS.OVERDUE, diasRestantes };
    if (diasRestantes <= config.deadlines.reminderDaysBefore) {
      return { situacao: MEASURE_SITUATIONS.DUE_SOON, diasRestantes };
    }
    return { situacao: MEASURE_SITUATIONS.ON_TIME, diasRestantes };
  }

  function measure(record, todayStr = today()) {
    const situation = measureSituation(record, todayStr);
    const aluno = students.findById(record.alunoId);
    return {
      ...record,
      ...situation,
      vencida: situation.situacao === MEASURE_SITUATIONS.OVERDUE,
      alunoNome: aluno ? aluno.nome : null,
      turmaNome: aluno ? nameOf(turmas, aluno.turmaId) : null,
    };
  }

  function studentRef(id) {
    const s = students.findById(id);
    return s ? { id: s.id, nome: s.nome, numeroProcesso: s.numeroProcesso } : null;
  }

  function student(record) {
    return {
      ...record,
      turmaNome: nameOf(turmas, record.turmaId),
      turnoNome: nameOf(shifts, record.turnoId),
    };
  }

  function turma(record) {
    return {
      ...record,
      turnoNome: nameOf(shifts, record.turnoId),
      cursoNome: nameOf(courses, record.cursoId),
      classeNome: nameOf(classes, record.classeId),
      totalAlunos: students.count((s) => s.turmaId === record.id),
    };
  }

  function occurrence(record, { withMeasures = false } = {}) {
    const todayStr = today();
    const result = {
      ...record,
      alunos: record.alunoIds.map(studentRef).filter(Boolean),
      totalMedidas: measures.count((m) => m.ocorrenciaId === record.id),
      createdByNome: nameOf(users, record.createdBy),
    };
    if (withMeasures) {
      result.medidas = measures
        .filter((m) => m.ocorrenciaId === record.id)
        .sort((a, b) => a.prazo.localeCompare(b.prazo))
        .map((m) => measure(m, todayStr));
    }
    return result;
  }

  return {
    today, measureSituation, measure, studentRef, student, turma, occurrence,
    occurrences, nameOf,
  };
}

module.exports = { createPresenters };
