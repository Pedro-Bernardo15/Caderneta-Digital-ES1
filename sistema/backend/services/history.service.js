'use strict';

const { NotFoundError } = require('../utils/errors');
const { todayString } = require('../utils/dates');
const { ROLES } = require('../config/constants');

// Ordem de desempate entre eventos do mesmo dia na linha cronológica.
const EVENT_ORDER = ['ocorrencia', 'medida_aplicada', 'contacto', 'reuniao', 'medida_cumprida'];

// O acompanhamento (encarregados, contactos e reuniões) é dados pessoais:
// só Coordenador e Direcção o podem ler. O Funcionário recebe apenas a parte
// operacional do histórico (ocorrências e medidas).
const FOLLOW_UP_ROLES = Object.freeze([ROLES.COORDENADOR, ROLES.DIRECAO]);

/** Histórico individual do aluno, num único resultado e por ordem cronológica. */
function createHistoryService({ db, config, presenters }) {
  const students = db.collection('students');
  const turmas = db.collection('turmas');
  const shifts = db.collection('shifts');
  const courses = db.collection('courses');
  const classes = db.collection('classes');
  const occurrences = db.collection('occurrences');
  const measures = db.collection('measures');
  const guardians = db.collection('guardians');
  const links = db.collection('studentGuardians');
  const contacts = db.collection('contacts');
  const meetings = db.collection('meetings');

  const byDate = (field) => (a, b) => String(a[field]).localeCompare(String(b[field]))
    || String(a.createdAt).localeCompare(String(b.createdAt));

  function getStudentHistory(studentId, query = {}, user = null) {
    const student = students.findById(studentId);
    if (!student) throw new NotFoundError('Aluno não encontrado.');

    const canFollowUp = FOLLOW_UP_ROLES.includes(user && user.role);
    const descending = query.ordem === 'desc';
    const order = (list) => (descending ? list.reverse() : list);
    const todayStr = presenters.today();

    const turma = turmas.findById(student.turmaId);
    const turno = shifts.findById(student.turnoId);

    const studentMeasures = measures.filter((m) => m.alunoId === studentId)
      .sort(byDate('dataAplicacao'));

    const studentOccurrences = occurrences.filter((o) => o.alunoIds.includes(studentId))
      .sort(byDate('data'))
      .map((o) => ({
        id: o.id,
        titulo: o.titulo,
        descricao: o.descricao,
        data: o.data,
        gravidade: o.gravidade,
        testemunhas: o.testemunhas,
        intervenientes: o.intervenientes,
        outrosAlunos: o.alunoIds.filter((id) => id !== studentId).map(presenters.studentRef).filter(Boolean),
        medidas: studentMeasures
          .filter((m) => m.ocorrenciaId === o.id)
          .map((m) => presenters.measure(m, todayStr)),
      }));

    const guardianList = canFollowUp ? links.filter((l) => l.alunoId === studentId).map((l) => {
      const g = guardians.findById(l.encarregadoId);
      return g ? { ...g, parentesco: l.parentesco } : null;
    }).filter(Boolean) : [];

    const contactList = canFollowUp ? contacts.filter((c) => c.alunoId === studentId)
      .sort(byDate('data'))
      .map((c) => {
        const g = guardians.findById(c.encarregadoId);
        return { ...c, encarregadoNome: g ? g.nome : null };
      }) : [];

    const meetingList = canFollowUp
      ? meetings.filter((r) => r.alunoIds.includes(studentId)).sort(byDate('data'))
      : [];

    // Linha cronológica unificada de todos os eventos do aluno.
    const timeline = [];
    for (const o of studentOccurrences) {
      timeline.push({ data: o.data, tipo: 'ocorrencia', refId: o.id, titulo: o.titulo, gravidade: o.gravidade });
    }
    for (const m of studentMeasures) {
      timeline.push({
        data: m.dataAplicacao, tipo: 'medida_aplicada', refId: m.id,
        descricao: m.descricao, prazo: m.prazo, estado: m.estado,
      });
      if (m.dataCumprimento) {
        timeline.push({
          data: m.dataCumprimento, tipo: 'medida_cumprida', refId: m.id, descricao: m.descricao,
        });
      }
    }
    for (const c of contactList) {
      timeline.push({
        data: c.data, tipo: 'contacto', refId: c.id,
        meioContacto: c.meioContacto, encarregadoNome: c.encarregadoNome, resumo: c.resumo,
      });
    }
    for (const r of meetingList) {
      timeline.push({
        data: r.data, tipo: 'reuniao', refId: r.id, objectivo: r.objectivo, estado: r.estado,
      });
    }
    timeline.sort((a, b) => a.data.localeCompare(b.data)
      || EVENT_ORDER.indexOf(a.tipo) - EVENT_ORDER.indexOf(b.tipo));

    const gravidades = {};
    for (const o of studentOccurrences) gravidades[o.gravidade] = (gravidades[o.gravidade] || 0) + 1;
    const presentedMeasures = studentMeasures.map((m) => presenters.measure(m, todayStr));

    const history = {
      aluno: {
        id: student.id,
        nome: student.nome,
        numeroProcesso: student.numeroProcesso,
        dataNascimento: student.dataNascimento,
        genero: student.genero,
        estado: student.estado,
        dataRegisto: student.dataRegisto,
      },
      turma: turma ? {
        id: turma.id,
        nome: turma.nome,
        anoLectivo: turma.anoLectivo,
        curso: presenters.nameOf(courses, turma.cursoId),
        classe: presenters.nameOf(classes, turma.classeId),
      } : null,
      turno: turno ? { id: turno.id, nome: turno.nome } : null,
      resumo: {
        totalOcorrencias: studentOccurrences.length,
        ocorrenciasPorGravidade: gravidades,
        totalMedidas: presentedMeasures.length,
        medidasPorCumprir: presentedMeasures.filter((m) => m.estado === 'Por cumprir').length,
        medidasCumpridas: presentedMeasures.filter((m) => m.estado === 'Cumprida').length,
        medidasVencidas: presentedMeasures.filter((m) => m.vencida).length,
        geradoEm: todayString(new Date(), config.timezone),
      },
      ocorrencias: order(studentOccurrences),
      medidas: order(presentedMeasures),
      cronologia: order(timeline),
    };

    // Acompanhamento: apenas Coordenador e Direcção. Para o Funcionário as
    // chaves nem sequer existem, para não expor contagens de dados pessoais.
    if (canFollowUp) {
      history.resumo.totalContactos = contactList.length;
      history.resumo.totalReunioes = meetingList.length;
      history.encarregados = guardianList;
      history.contactos = order(contactList);
      history.reunioes = order(meetingList);
    }

    return history;
  }

  return { getStudentHistory };
}

module.exports = { createHistoryService };
