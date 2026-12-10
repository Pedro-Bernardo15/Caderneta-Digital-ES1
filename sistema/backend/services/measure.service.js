'use strict';

const {
  MEASURE_STATUS, MEASURE_STATUS_VALUES, MEASURE_SITUATIONS,
} = require('../config/constants');
const { Validation } = require('../utils/validators');
const {
  BusinessRuleError, ConflictError, NotFoundError, ValidationError, referenceError,
} = require('../utils/errors');
const { newId } = require('../utils/ids');
const { paginate } = require('../utils/pagination');

const SITUATION_VALUES = Object.values(MEASURE_SITUATIONS);

function createMeasureService({ db, clock, presenters }) {
  const measures = db.collection('measures');
  const occurrences = db.collection('occurrences');
  const students = db.collection('students');

  function list(query = {}) {
    if (query.estado && !MEASURE_STATUS_VALUES.includes(query.estado)) {
      throw new ValidationError(`O parâmetro estado deve ser um de: ${MEASURE_STATUS_VALUES.join(', ')}.`);
    }
    if (query.situacao && !SITUATION_VALUES.includes(query.situacao)) {
      throw new ValidationError(`O parâmetro situacao deve ser um de: ${SITUATION_VALUES.join(', ')}.`);
    }

    const todayStr = presenters.today();
    let items = measures.all().slice();
    if (query.estado) items = items.filter((m) => m.estado === query.estado);
    if (query.alunoId) items = items.filter((m) => m.alunoId === query.alunoId);
    if (query.ocorrenciaId) items = items.filter((m) => m.ocorrenciaId === query.ocorrenciaId);
    if (query.turmaId) {
      const ids = new Set(students.filter((s) => s.turmaId === query.turmaId).map((s) => s.id));
      items = items.filter((m) => ids.has(m.alunoId));
    }
    let presented = items.map((m) => presenters.measure(m, todayStr));
    if (query.situacao) presented = presented.filter((m) => m.situacao === query.situacao);
    presented.sort((a, b) => a.prazo.localeCompare(b.prazo));

    const page = paginate(presented, query);
    return { items: page.items, meta: page.meta };
  }

  function getById(id) {
    const measure = measures.findById(id);
    if (!measure) throw new NotFoundError('Medida não encontrada.');
    return presenters.measure(measure);
  }

  /**
   * RN02: o prazo é obrigatório.
   * RN03: o estado inicial é sempre "Por cumprir" e não pode ser indicado.
   */
  function create(body, actor) {
    const v = new Validation(body, { today: presenters.today() });

    const forbidden = ['estado', 'dataCumprimento'].filter((f) => Object.hasOwn(body, f));
    if (forbidden.length > 0) {
      throw new BusinessRuleError(
        'O estado de uma medida é definido pelo sistema: começa sempre "Por cumprir" e só passa a "Cumprida" através do registo de cumprimento.',
        forbidden.map((field) => ({ field, message: 'Campo não permitido na criação de uma medida.' })),
      );
    }

    const ocorrenciaId = v.id('ocorrenciaId', { required: true, label: 'ocorrenciaId' });
    const alunoId = v.id('alunoId', { required: true, label: 'alunoId' });
    const descricao = v.string('descricao', { required: true, label: 'descrição da medida', max: 1000 });
    const prazo = v.date('prazo', {
      required: true,
      allowFuture: true,
      label: 'prazo',
      requiredMessage: 'O prazo da medida é obrigatório.',
    });
    v.finish();

    const occurrence = occurrences.findById(ocorrenciaId);
    if (!occurrence) throw referenceError('ocorrenciaId', 'A ocorrência indicada não existe.');
    if (!students.findById(alunoId)) throw referenceError('alunoId', 'O aluno indicado não existe.');
    if (!occurrence.alunoIds.includes(alunoId)) {
      throw referenceError('alunoId', 'O aluno indicado não está associado a esta ocorrência.');
    }
    if (prazo < occurrence.data) {
      throw new BusinessRuleError('O prazo da medida não pode ser anterior à data da ocorrência.', [
        { field: 'prazo', message: 'Prazo anterior à data da ocorrência.' },
      ]);
    }

    return db.transaction(() => {
      const now = clock.now().toISOString();
      const record = measures.insert({
        id: newId(),
        ocorrenciaId,
        alunoId,
        descricao,
        prazo,
        estado: MEASURE_STATUS.PENDING,
        dataCumprimento: null,
        dataAplicacao: presenters.today(),
        createdBy: actor.id,
        createdAt: now,
        updatedAt: now,
      });
      return presenters.measure(record);
    });
  }

  /** Regista o cumprimento (única transição possível: Por cumprir → Cumprida). */
  function complete(id, body, actor) {
    const measure = measures.findById(id);
    if (!measure) throw new NotFoundError('Medida não encontrada.');

    const v = new Validation(body, { today: presenters.today() });
    const dataCumprimento = v.date('dataCumprimento', { label: 'data de cumprimento' });
    const observacoes = v.string('observacoes', { label: 'observações', max: 1000 });
    v.finish();

    if (measure.estado === MEASURE_STATUS.DONE) {
      throw new ConflictError('Esta medida já foi registada como cumprida.');
    }
    const effectiveDate = dataCumprimento || presenters.today();
    const occurrence = occurrences.findById(measure.ocorrenciaId);
    if (occurrence && effectiveDate < occurrence.data) {
      throw new BusinessRuleError('A data de cumprimento não pode ser anterior à data da ocorrência.', [
        { field: 'dataCumprimento', message: 'Data anterior à ocorrência.' },
      ]);
    }

    return db.transaction(() => {
      const updated = measures.update(id, {
        estado: MEASURE_STATUS.DONE,
        dataCumprimento: effectiveDate,
        cumpridaPor: actor.id,
        observacoesCumprimento: observacoes || '',
        updatedAt: clock.now().toISOString(),
      });
      return presenters.measure(updated);
    });
  }

  return { list, getById, create, complete };
}

module.exports = { createMeasureService };
