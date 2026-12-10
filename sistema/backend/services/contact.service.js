'use strict';

const { CONTACT_CHANNELS } = require('../config/constants');
const { Validation } = require('../utils/validators');
const { NotFoundError, BusinessRuleError, referenceError } = require('../utils/errors');
const { newId } = require('../utils/ids');

/** Registo de contactos com encarregados, realizados pelo Coordenador de Turno (RN07). */
function createContactService({ db, clock, presenters }) {
  const contacts = db.collection('contacts');
  const students = db.collection('students');
  const guardians = db.collection('guardians');
  const links = db.collection('studentGuardians');

  const present = (c) => ({ ...c, encarregadoNome: presenters.nameOf(guardians, c.encarregadoId) });

  function create(body, actor) {
    const v = new Validation(body, { today: presenters.today() });
    const alunoId = v.id('alunoId', { required: true, label: 'alunoId' });
    const encarregadoId = v.id('encarregadoId', { required: true, label: 'encarregadoId' });
    const data = v.dateTime('data', { required: true, label: 'data do contacto' });
    const meioContacto = v.enumValue('meioContacto', CONTACT_CHANNELS, { required: true, label: 'meioContacto' });
    const resumo = v.string('resumo', { required: true, label: 'resumo', max: 2000 });
    v.finish();

    if (!students.findById(alunoId)) throw referenceError('alunoId', 'O aluno indicado não existe.');
    if (!guardians.findById(encarregadoId)) {
      throw referenceError('encarregadoId', 'O encarregado de educação indicado não existe.');
    }
    // O contacto só faz sentido com um encarregado associado ao aluno.
    if (!links.findOne((l) => l.alunoId === alunoId && l.encarregadoId === encarregadoId)) {
      throw new BusinessRuleError('O encarregado indicado não está associado a este aluno.', [
        { field: 'encarregadoId', message: 'Associe primeiro o encarregado ao aluno.' },
      ]);
    }

    return db.transaction(() => {
      const record = contacts.insert({
        id: newId(), alunoId, encarregadoId, data, meioContacto, resumo,
        createdBy: actor.id, createdAt: clock.now().toISOString(),
      });
      return present(record);
    });
  }

  /** Mais recentes primeiro. */
  function listForStudent(studentId) {
    if (!students.findById(studentId)) throw new NotFoundError('Aluno não encontrado.');
    return contacts.filter((c) => c.alunoId === studentId)
      .sort((a, b) => b.data.localeCompare(a.data))
      .map(present);
  }

  return { create, listForStudent };
}

module.exports = { createContactService };
