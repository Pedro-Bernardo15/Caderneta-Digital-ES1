'use strict';

const { MEETING_STATUS, MEETING_STATUS_VALUES } = require('../config/constants');
const { Validation } = require('../utils/validators');
const { BusinessRuleError, NotFoundError, ValidationError } = require('../utils/errors');
const { newId } = require('../utils/ids');
const { paginate } = require('../utils/pagination');
const { definedOnly } = require('../utils/object');
const { isValidDateString } = require('../utils/dates');

function createMeetingService({ db, clock, presenters }) {
  const meetings = db.collection('meetings');
  const students = db.collection('students');

  const present = (m) => ({ ...m, alunos: m.alunoIds.map(presenters.studentRef).filter(Boolean) });

  function parseFields(body, { partial }) {
    const v = new Validation(body, { partial });
    const fields = {
      alunoIds: v.idArray('alunoIds', {
        required: true, min: 1, label: 'alunoIds',
        minMessage: 'Uma reunião deve ter pelo menos um aluno associado.',
      }),
      data: v.dateTime('data', { required: true, allowFuture: true, label: 'data da reunião' }),
      objectivo: v.string('objectivo', { required: true, label: 'objectivo', max: 500 }),
      participantes: v.stringArray('participantes', { label: 'participantes' }),
      observacoes: v.string('observacoes', { label: 'observações', max: 2000 }),
      estado: v.enumValue('estado', MEETING_STATUS_VALUES, { label: 'estado' }),
    };
    v.finish();
    return fields;
  }

  function assertStudentsExist(alunoIds) {
    const missing = alunoIds.filter((id) => !students.findById(id));
    if (missing.length > 0) {
      throw new BusinessRuleError('Alguns dos alunos indicados não existem.',
        missing.map((id) => ({ field: 'alunoIds', message: `Aluno inexistente: ${id}` })));
    }
  }

  /** Uma reunião futura não pode estar marcada como realizada. */
  function assertStateMatchesDate(estado, data) {
    if (estado === MEETING_STATUS.DONE && data.slice(0, 10) > presenters.today()) {
      throw new BusinessRuleError('Uma reunião agendada para o futuro não pode ser marcada como realizada.', [
        { field: 'estado', message: 'Data da reunião posterior a hoje.' },
      ]);
    }
  }

  function list(query = {}) {
    for (const field of ['de', 'ate']) {
      if (query[field] !== undefined && !isValidDateString(query[field])) {
        throw new ValidationError(`O parâmetro ${field} deve ser uma data válida (AAAA-MM-DD).`);
      }
    }
    let items = meetings.all().slice();
    if (query.alunoId) items = items.filter((m) => m.alunoIds.includes(query.alunoId));
    if (query.estado) items = items.filter((m) => m.estado === query.estado);
    if (query.de) items = items.filter((m) => m.data.slice(0, 10) >= query.de);
    if (query.ate) items = items.filter((m) => m.data.slice(0, 10) <= query.ate);
    items.sort((a, b) => b.data.localeCompare(a.data));
    const page = paginate(items, query);
    return { items: page.items.map(present), meta: page.meta };
  }

  function create(body, actor) {
    const f = parseFields(body, { partial: false });
    assertStudentsExist(f.alunoIds);
    const estado = f.estado || MEETING_STATUS.SCHEDULED;
    assertStateMatchesDate(estado, f.data);

    return db.transaction(() => {
      const now = clock.now().toISOString();
      const record = meetings.insert({
        id: newId(),
        alunoIds: f.alunoIds,
        data: f.data,
        objectivo: f.objectivo,
        participantes: f.participantes || [],
        observacoes: f.observacoes || '',
        estado,
        createdBy: actor.id,
        createdAt: now,
        updatedAt: now,
      });
      return present(record);
    });
  }

  function update(id, body) {
    const existing = meetings.findById(id);
    if (!existing) throw new NotFoundError('Reunião não encontrada.');

    const changes = definedOnly(parseFields(body, { partial: true }));
    if (Object.keys(changes).length === 0) {
      throw new ValidationError('Indique pelo menos um campo para actualizar.');
    }
    if (changes.alunoIds) assertStudentsExist(changes.alunoIds);
    assertStateMatchesDate(changes.estado ?? existing.estado, changes.data ?? existing.data);

    return db.transaction(() => present(
      meetings.update(id, { ...changes, updatedAt: clock.now().toISOString() }),
    ));
  }

  return { list, create, update };
}

module.exports = { createMeetingService };
