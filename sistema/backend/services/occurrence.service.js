'use strict';

const { GRAVIDADES } = require('../config/constants');
const { Validation } = require('../utils/validators');
const {
  BusinessRuleError, ConflictError, NotFoundError, ValidationError,
} = require('../utils/errors');
const { newId } = require('../utils/ids');
const { paginate } = require('../utils/pagination');
const { definedOnly } = require('../utils/object');
const { normalizeText } = require('../utils/text');
const { isValidDateString } = require('../utils/dates');

const RN01_MESSAGE = 'Uma ocorrência deve ter pelo menos um aluno associado.';

function createOccurrenceService({ db, clock, presenters }) {
  const occurrences = db.collection('occurrences');
  const students = db.collection('students');
  const measures = db.collection('measures');

  function parseFields(body, { partial }) {
    const v = new Validation(body, { today: presenters.today(), partial });
    const fields = {
      titulo: v.string('titulo', { required: true, label: 'titulo', max: 200 }),
      descricao: v.string('descricao', { required: true, label: 'descrição detalhada', max: 5000 }),
      data: v.date('data', { required: true, label: 'data da ocorrência' }),
      gravidade: v.enumValue('gravidade', GRAVIDADES, { required: true, label: 'gravidade' }),
      // RN01: pelo menos um aluno, também ao actualizar.
      alunoIds: v.idArray('alunoIds', {
        required: true, min: 1, label: 'alunoIds', minMessage: RN01_MESSAGE,
      }),
      testemunhas: v.stringArray('testemunhas', { label: 'testemunhas' }),
      intervenientes: v.stringArray('intervenientes', { label: 'intervenientes' }),
    };
    v.finish();
    return fields;
  }

  function assertStudentsExist(alunoIds) {
    const missing = alunoIds.filter((id) => !students.findById(id));
    if (missing.length > 0) {
      throw new BusinessRuleError(
        missing.length === 1 ? 'O aluno indicado não existe.' : 'Alguns dos alunos indicados não existem.',
        missing.map((id) => ({ field: 'alunoIds', message: `Aluno inexistente: ${id}` })),
      );
    }
  }

  /**
   * Alunos inactivos ou transferidos já não frequentam a escola. O histórico
   * continua consultável, mas não se criam ocorrências novas para eles.
   */
  function assertStudentsActive(alunoIds) {
    const blocked = alunoIds
      .map((id) => students.findById(id))
      .filter((student) => student && student.estado !== 'activo');
    if (blocked.length > 0) {
      throw new BusinessRuleError(
        'Só é possível associar alunos activos a novas ocorrências. Alunos inactivos ou transferidos mantêm o histórico, mas não podem receber novos registos.',
        blocked.map((student) => ({
          field: 'alunoIds',
          message: `${student.nome} está ${student.estado}.`,
        })),
      );
    }
  }

  function list(query = {}) {
    for (const field of ['de', 'ate']) {
      if (query[field] !== undefined && !isValidDateString(query[field])) {
        throw new ValidationError(`O parâmetro ${field} deve ser uma data válida (AAAA-MM-DD).`);
      }
    }
    let items = occurrences.all().slice();
    if (query.alunoId) items = items.filter((o) => o.alunoIds.includes(query.alunoId));
    if (query.turmaId) {
      const ids = new Set(students.filter((s) => s.turmaId === query.turmaId).map((s) => s.id));
      items = items.filter((o) => o.alunoIds.some((id) => ids.has(id)));
    }
    if (query.gravidade) items = items.filter((o) => o.gravidade === query.gravidade);
    if (query.de) items = items.filter((o) => o.data >= query.de);
    if (query.ate) items = items.filter((o) => o.data <= query.ate);
    if (query.search) {
      const term = normalizeText(query.search);
      items = items.filter((o) => normalizeText(o.titulo).includes(term));
    }
    items.sort((a, b) => b.data.localeCompare(a.data) || b.createdAt.localeCompare(a.createdAt));
    const page = paginate(items, query);
    return { items: page.items.map((o) => presenters.occurrence(o)), meta: page.meta };
  }

  function getById(id) {
    const record = occurrences.findById(id);
    if (!record) throw new NotFoundError('Ocorrência não encontrada.');
    return presenters.occurrence(record, { withMeasures: true });
  }

  function create(body, actor) {
    const f = parseFields(body, { partial: false });
    assertStudentsExist(f.alunoIds);
    assertStudentsActive(f.alunoIds);

    return db.transaction(() => {
      const now = clock.now().toISOString();
      const record = occurrences.insert({
        id: newId(),
        titulo: f.titulo,
        descricao: f.descricao,
        data: f.data,
        gravidade: f.gravidade,
        alunoIds: f.alunoIds,
        testemunhas: f.testemunhas || [],
        intervenientes: f.intervenientes || [],
        createdBy: actor.id,
        createdAt: now,
        updatedAt: now,
      });
      return presenters.occurrence(record, { withMeasures: true });
    });
  }

  function update(id, body) {
    const existing = occurrences.findById(id);
    if (!existing) throw new NotFoundError('Ocorrência não encontrada.');

    const changes = definedOnly(parseFields(body, { partial: true }));
    if (Object.keys(changes).length === 0) {
      throw new ValidationError('Indique pelo menos um campo para actualizar.');
    }

    if (changes.alunoIds) {
      assertStudentsExist(changes.alunoIds);
      // Só se valida o estado dos alunos acrescentados: editar uma ocorrência
      // histórica que já inclui um aluno entretanto inactivado continua possível.
      const added = changes.alunoIds.filter((studentId) => !existing.alunoIds.includes(studentId));
      assertStudentsActive(added);
      // Não se pode retirar um aluno que já tem medidas ligadas a esta ocorrência.
      const blocked = existing.alunoIds.filter((studentId) => !changes.alunoIds.includes(studentId)
        && measures.findOne((m) => m.ocorrenciaId === id && m.alunoId === studentId));
      if (blocked.length > 0) {
        throw new ConflictError(
          'Não é possível retirar alunos que têm medidas associadas a esta ocorrência.',
          blocked.map((studentId) => ({ field: 'alunoIds', message: `Aluno com medidas: ${studentId}` })),
        );
      }
    }

    return db.transaction(() => {
      const updated = occurrences.update(id, { ...changes, updatedAt: clock.now().toISOString() });
      return presenters.occurrence(updated, { withMeasures: true });
    });
  }

  return { list, getById, create, update };
}

module.exports = { createOccurrenceService };
