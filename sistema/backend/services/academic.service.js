'use strict';

const { Validation } = require('../utils/validators');
const {
  ConflictError, NotFoundError, BusinessRuleError, referenceError,
} = require('../utils/errors');
const { newId } = require('../utils/ids');
const { byName } = require('../utils/text');

const ANO_LECTIVO_RE = /^\d{4}(\/\d{4})?$/;

/** Estrutura académica: turnos, cursos, classes e turmas. */
function createAcademicService({ db, clock, presenters }) {
  const shifts = db.collection('shifts');
  const courses = db.collection('courses');
  const classes = db.collection('classes');
  const turmas = db.collection('turmas');
  const students = db.collection('students');

  const key = (text) => text.trim().toLowerCase();
  const nowIso = () => clock.now().toISOString();

  /** Turnos e cursos partilham a mesma forma: nome único + descrição. */
  function createNamed(collection, body, actor, { label, duplicateMessage }) {
    const v = new Validation(body);
    const nome = v.string('nome', { required: true, label: `nome do ${label}`, max: 80 });
    const descricao = v.string('descricao', { label: 'descrição', max: 500 });
    v.finish();

    return db.transaction(() => {
      if (collection.findOne((r) => key(r.nome) === key(nome))) throw new ConflictError(duplicateMessage);
      const now = nowIso();
      return collection.insert({
        id: newId(), nome, descricao: descricao || '', createdBy: actor.id, createdAt: now, updatedAt: now,
      });
    });
  }

  const listShifts = () => shifts.all().slice().sort(byName);
  const listCourses = () => courses.all().slice().sort(byName);

  const createShift = (body, actor) => createNamed(shifts, body, actor, {
    label: 'turno', duplicateMessage: 'Já existe um turno com esse nome.',
  });
  const createCourse = (body, actor) => createNamed(courses, body, actor, {
    label: 'curso', duplicateMessage: 'Já existe um curso com esse nome.',
  });

  // ----- Classes -----
  function listClasses(query = {}) {
    let items = classes.all().slice();
    if (query.cursoId) items = items.filter((c) => c.cursoId === query.cursoId);
    return items.sort(byName).map((c) => ({ ...c, cursoNome: presenters.nameOf(courses, c.cursoId) }));
  }

  function createClass(body, actor) {
    const v = new Validation(body);
    const nome = v.string('nome', { required: true, label: 'nome da classe', max: 80 });
    const cursoId = v.id('cursoId', { required: true, label: 'cursoId' });
    v.finish();

    if (!courses.findById(cursoId)) throw referenceError('cursoId', 'O curso indicado não existe.');
    return db.transaction(() => {
      if (classes.findOne((c) => c.cursoId === cursoId && key(c.nome) === key(nome))) {
        throw new ConflictError('Já existe uma classe com esse nome neste curso.');
      }
      const now = nowIso();
      const record = classes.insert({
        id: newId(), nome, cursoId, createdBy: actor.id, createdAt: now, updatedAt: now,
      });
      return { ...record, cursoNome: presenters.nameOf(courses, cursoId) };
    });
  }

  // ----- Turmas (RN06: Funcionário também as regista) -----
  function listTurmas(query = {}) {
    let items = turmas.all().slice();
    for (const field of ['turnoId', 'cursoId', 'classeId', 'anoLectivo']) {
      if (query[field]) items = items.filter((t) => t[field] === query[field]);
    }
    return items.sort(byName).map(presenters.turma);
  }

  function getTurma(id) {
    const turma = turmas.findById(id);
    if (!turma) throw new NotFoundError('Turma não encontrada.');
    const alunos = students.filter((s) => s.turmaId === id)
      .sort(byName)
      .map((s) => ({ id: s.id, nome: s.nome, numeroProcesso: s.numeroProcesso, estado: s.estado }));
    return { ...presenters.turma(turma), alunos };
  }

  function createTurma(body, actor) {
    const v = new Validation(body);
    const nome = v.string('nome', { required: true, label: 'nome da turma', max: 80 });
    const turnoId = v.id('turnoId', { required: true, label: 'turnoId' });
    const cursoId = v.id('cursoId', { required: true, label: 'cursoId' });
    const classeId = v.id('classeId', { required: true, label: 'classeId' });
    const anoLectivo = v.string('anoLectivo', {
      required: true, label: 'anoLectivo', max: 9, pattern: ANO_LECTIVO_RE,
      patternMessage: 'O campo anoLectivo deve ter o formato AAAA ou AAAA/AAAA (ex.: 2026/2027).',
    });
    v.finish();

    if (anoLectivo.includes('/')) {
      const [from, to] = anoLectivo.split('/').map(Number);
      if (to !== from + 1) {
        throw new BusinessRuleError('O ano lectivo deve abranger anos consecutivos (ex.: 2026/2027).', [
          { field: 'anoLectivo', message: 'Anos não consecutivos.' },
        ]);
      }
    }
    if (!shifts.findById(turnoId)) throw referenceError('turnoId', 'O turno indicado não existe.');
    if (!courses.findById(cursoId)) throw referenceError('cursoId', 'O curso indicado não existe.');
    const classe = classes.findById(classeId);
    if (!classe) throw referenceError('classeId', 'A classe indicada não existe.');
    if (classe.cursoId !== cursoId) {
      throw referenceError('classeId', 'A classe indicada não pertence ao curso indicado.');
    }

    return db.transaction(() => {
      if (turmas.findOne((t) => key(t.nome) === key(nome) && t.anoLectivo === anoLectivo && t.turnoId === turnoId)) {
        throw new ConflictError('Já existe uma turma com esse nome, ano lectivo e turno.');
      }
      const now = nowIso();
      const record = turmas.insert({
        id: newId(), nome, turnoId, cursoId, classeId, anoLectivo,
        createdBy: actor.id, createdAt: now, updatedAt: now,
      });
      return presenters.turma(record);
    });
  }

  return {
    listShifts, createShift, listCourses, createCourse, listClasses, createClass,
    listTurmas, getTurma, createTurma,
  };
}

module.exports = { createAcademicService };
