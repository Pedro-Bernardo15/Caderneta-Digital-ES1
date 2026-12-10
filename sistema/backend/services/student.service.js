'use strict';

const { GENEROS, ESTADOS_ALUNO } = require('../config/constants');
const { Validation } = require('../utils/validators');
const {
  ConflictError, NotFoundError, ValidationError, referenceError,
} = require('../utils/errors');
const { newId } = require('../utils/ids');
const { paginate } = require('../utils/pagination');
const { definedOnly } = require('../utils/object');
const { normalizeText, byName } = require('../utils/text');

const PROCESS_RE = /^[A-Za-z0-9._/-]+$/;

function createStudentService({ db, clock, presenters }) {
  const students = db.collection('students');
  const turmas = db.collection('turmas');

  const sameProcess = (a, b) => a.toLowerCase() === b.toLowerCase();

  function parseFields(body, { partial }) {
    const v = new Validation(body, { today: presenters.today(), partial });
    const fields = {
      nome: v.string('nome', { required: true, label: 'nome', max: 120 }),
      numeroProcesso: v.string('numeroProcesso', {
        required: true, label: 'numeroProcesso', max: 40, pattern: PROCESS_RE,
        patternMessage: 'O campo numeroProcesso só pode conter letras, números e . _ / -.',
      }),
      dataNascimento: v.date('dataNascimento', { required: true, label: 'dataNascimento', min: '1900-01-01' }),
      genero: v.enumValue('genero', GENEROS, { required: true, label: 'genero' }),
      turmaId: v.id('turmaId', { required: true, label: 'turmaId' }),
      turnoId: v.id('turnoId', { label: 'turnoId' }),
      estado: v.enumValue('estado', ESTADOS_ALUNO, { label: 'estado' }),
    };
    v.finish();
    return fields;
  }

  function list(query = {}) {
    let items = students.all().slice();
    for (const field of ['turmaId', 'turnoId', 'estado']) {
      if (query[field]) items = items.filter((s) => s[field] === query[field]);
    }
    if (query.search) {
      const term = normalizeText(query.search);
      items = items.filter((s) => normalizeText(s.nome).includes(term)
        || s.numeroProcesso.toLowerCase().includes(term));
    }
    items.sort(byName);
    const page = paginate(items, query);
    return { items: page.items.map(presenters.student), meta: page.meta };
  }

  function getById(id) {
    const student = students.findById(id);
    if (!student) throw new NotFoundError('Aluno não encontrado.');
    return presenters.student(student);
  }

  /** O turno do aluno deriva sempre da turma; se for enviado, tem de coincidir. */
  function resolveTurma(turmaId, turnoId) {
    const turma = turmas.findById(turmaId);
    if (!turma) throw referenceError('turmaId', 'A turma indicada não existe.');
    if (turnoId && turnoId !== turma.turnoId) {
      throw referenceError('turnoId', 'O turno indicado não corresponde ao turno da turma.');
    }
    return turma;
  }

  function create(body, actor) {
    const f = parseFields(body, { partial: false });
    const turma = resolveTurma(f.turmaId, f.turnoId);

    return db.transaction(() => {
      if (students.findOne((s) => sameProcess(s.numeroProcesso, f.numeroProcesso))) {
        throw new ConflictError('Já existe um aluno com esse número de processo.');
      }
      const now = clock.now().toISOString();
      const record = students.insert({
        id: newId(),
        nome: f.nome,
        numeroProcesso: f.numeroProcesso,
        dataNascimento: f.dataNascimento,
        genero: f.genero,
        turmaId: turma.id,
        turnoId: turma.turnoId,
        estado: f.estado || 'activo',
        dataRegisto: presenters.today(),
        createdBy: actor.id,
        createdAt: now,
        updatedAt: now,
      });
      return presenters.student(record);
    });
  }

  function update(id, body) {
    const existing = students.findById(id);
    if (!existing) throw new NotFoundError('Aluno não encontrado.');

    const f = parseFields(body, { partial: true });
    const { turnoId, ...changes } = definedOnly(f);
    if (Object.keys(changes).length === 0 && !turnoId) {
      throw new ValidationError('Indique pelo menos um campo para actualizar.');
    }

    const turma = resolveTurma(changes.turmaId || existing.turmaId, turnoId);
    changes.turmaId = turma.id;
    changes.turnoId = turma.turnoId;

    return db.transaction(() => {
      if (changes.numeroProcesso
        && students.findOne((s) => s.id !== id && sameProcess(s.numeroProcesso, changes.numeroProcesso))) {
        throw new ConflictError('Já existe um aluno com esse número de processo.');
      }
      const updated = students.update(id, { ...changes, updatedAt: clock.now().toISOString() });
      return presenters.student(updated);
    });
  }

  return { list, getById, create, update };
}

module.exports = { createStudentService };
