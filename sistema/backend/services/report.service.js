'use strict';

const {
  GRAVIDADES, MEASURE_STATUS, MEASURE_SITUATIONS,
} = require('../config/constants');
const { ValidationError } = require('../utils/errors');
const { isValidDateString, addDays } = require('../utils/dates');
const { byName } = require('../utils/text');

const percent = (part, total) => (total === 0 ? 0 : Math.round((part / total) * 1000) / 10);

function emptyGravity() {
  return Object.fromEntries(GRAVIDADES.map((g) => [g, 0]));
}

/** Relatórios (apenas Coordenador e Direcção — imposto nas rotas). */
function createReportService({ db, presenters }) {
  const turmas = db.collection('turmas');
  const students = db.collection('students');
  const occurrences = db.collection('occurrences');
  const measures = db.collection('measures');
  const classes = db.collection('classes');

  function assertDates(query) {
    for (const field of ['de', 'ate']) {
      if (query[field] !== undefined && !isValidDateString(query[field])) {
        throw new ValidationError(`O parâmetro ${field} deve ser uma data válida (AAAA-MM-DD).`);
      }
    }
  }

  const gravityDistribution = (list) => {
    const result = emptyGravity();
    for (const o of list) result[o.gravidade] += 1;
    return result;
  };

  /**
   * Alunos e ocorrências por turma. Uma ocorrência com alunos de várias
   * turmas conta uma vez em cada turma envolvida, mas só uma vez nos totais.
   */
  function occurrencesByClass(query = {}) {
    assertDates(query);
    let turmaList = turmas.all().slice();
    if (query.anoLectivo) turmaList = turmaList.filter((t) => t.anoLectivo === query.anoLectivo);
    if (query.turnoId) turmaList = turmaList.filter((t) => t.turnoId === query.turnoId);

    const inRange = occurrences.filter((o) => (!query.de || o.data >= query.de)
      && (!query.ate || o.data <= query.ate));

    const studentTurma = new Map(students.all().map((s) => [s.id, s.turmaId]));
    const byTurma = new Map(turmaList.map((t) => [t.id, new Set()]));
    for (const o of inRange) {
      for (const turmaId of new Set(o.alunoIds.map((id) => studentTurma.get(id)))) {
        if (byTurma.has(turmaId)) byTurma.get(turmaId).add(o.id);
      }
    }
    const occurrenceById = new Map(inRange.map((o) => [o.id, o]));

    const rows = turmaList.sort(byName).map((t) => {
      const ids = [...byTurma.get(t.id)];
      const list = ids.map((id) => occurrenceById.get(id));
      const involved = new Set(list.flatMap((o) => o.alunoIds
        .filter((sid) => studentTurma.get(sid) === t.id)));
      return {
        turmaId: t.id,
        turma: t.nome,
        anoLectivo: t.anoLectivo,
        turno: presenters.nameOf(db.collection('shifts'), t.turnoId),
        classeId: t.classeId,
        classe: presenters.nameOf(classes, t.classeId),
        totalAlunos: students.count((s) => s.turmaId === t.id),
        totalOcorrencias: ids.length,
        alunosEnvolvidos: involved.size,
        ocorrenciasPorGravidade: gravityDistribution(list),
        _ids: ids,
      };
    });

    // Agregação por classe (união das ocorrências das suas turmas).
    const classMap = new Map();
    for (const row of rows) {
      const entry = classMap.get(row.classeId) || {
        classeId: row.classeId, classe: row.classe, totalTurmas: 0, totalAlunos: 0, ids: new Set(),
      };
      entry.totalTurmas += 1;
      entry.totalAlunos += row.totalAlunos;
      row._ids.forEach((id) => entry.ids.add(id));
      classMap.set(row.classeId, entry);
    }
    const classRows = [...classMap.values()].map((e) => ({
      classeId: e.classeId,
      classe: e.classe,
      totalTurmas: e.totalTurmas,
      totalAlunos: e.totalAlunos,
      totalOcorrencias: e.ids.size,
      ocorrenciasPorGravidade: gravityDistribution([...e.ids].map((id) => occurrenceById.get(id))),
    }));

    const allIds = new Set(rows.flatMap((r) => r._ids));
    const distinct = [...allIds].map((id) => occurrenceById.get(id));

    return {
      filtros: {
        anoLectivo: query.anoLectivo || null, turnoId: query.turnoId || null,
        de: query.de || null, ate: query.ate || null,
      },
      totais: {
        totalTurmas: rows.length,
        totalAlunos: rows.reduce((sum, r) => sum + r.totalAlunos, 0),
        totalOcorrencias: distinct.length,
        ocorrenciasPorGravidade: gravityDistribution(distinct),
      },
      turmas: rows.map(({ _ids, ...row }) => row),
      classes: classRows,
    };
  }

  /** Medidas por cumprir / cumpridas / vencidas, no total e por turma. */
  function measuresReport(query = {}) {
    const todayStr = presenters.today();
    let list = measures.all();
    if (query.turmaId) {
      const ids = new Set(students.filter((s) => s.turmaId === query.turmaId).map((s) => s.id));
      list = list.filter((m) => ids.has(m.alunoId));
    }
    const presented = list.map((m) => presenters.measure(m, todayStr));

    const count = (items) => {
      const total = items.length;
      const cumpridas = items.filter((m) => m.estado === MEASURE_STATUS.DONE).length;
      return {
        total,
        porCumprir: total - cumpridas,
        cumpridas,
        vencidas: items.filter((m) => m.situacao === MEASURE_SITUATIONS.OVERDUE).length,
        proximasDoPrazo: items.filter((m) => m.situacao === MEASURE_SITUATIONS.DUE_SOON).length,
        taxaCumprimento: percent(cumpridas, total),
      };
    };

    const studentTurma = new Map(students.all().map((s) => [s.id, s.turmaId]));
    const porTurma = turmas.all().slice().sort(byName)
      .map((t) => ({
        turmaId: t.id,
        turma: t.nome,
        ...count(presented.filter((m) => studentTurma.get(m.alunoId) === t.id)),
      }))
      .filter((row) => row.total > 0);

    return {
      totais: count(presented),
      porTurma,
      medidasVencidas: presented
        .filter((m) => m.situacao === MEASURE_SITUATIONS.OVERDUE)
        .sort((a, b) => a.prazo.localeCompare(b.prazo)),
    };
  }

  /** Indicadores gerais da instituição. */
  function summary() {
    const todayStr = presenters.today();
    const presented = measures.all().map((m) => presenters.measure(m, todayStr));
    const done = presented.filter((m) => m.estado === MEASURE_STATUS.DONE).length;
    const involved = new Set(occurrences.all().flatMap((o) => o.alunoIds));
    const since = addDays(todayStr, -30);
    const links = occurrences.all().reduce((sum, o) => sum + o.alunoIds.length, 0);

    return {
      totalAlunos: students.count(),
      alunosActivos: students.count((s) => s.estado === 'activo'),
      totalTurmas: turmas.count(),
      totalOcorrencias: occurrences.count(),
      ocorrenciasUltimos30Dias: occurrences.count((o) => o.data >= since),
      ocorrenciasPorGravidade: gravityDistribution(occurrences.all()),
      alunosComOcorrencias: involved.size,
      mediaAlunosPorOcorrencia: occurrences.count() === 0 ? 0 : Math.round((links / occurrences.count()) * 10) / 10,
      totalMedidas: presented.length,
      medidasPorCumprir: presented.length - done,
      medidasCumpridas: done,
      medidasVencidas: presented.filter((m) => m.situacao === MEASURE_SITUATIONS.OVERDUE).length,
      taxaCumprimento: percent(done, presented.length),
      geradoEm: todayStr,
    };
  }

  return { occurrencesByClass, measuresReport, summary };
}

module.exports = { createReportService };
