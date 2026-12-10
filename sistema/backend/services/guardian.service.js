'use strict';

const { Validation } = require('../utils/validators');
const { ConflictError, NotFoundError, referenceError } = require('../utils/errors');
const { newId } = require('../utils/ids');
const { paginate } = require('../utils/pagination');
const { normalizeText, byName } = require('../utils/text');

const PHONE_RE = /^[0-9+()\s.-]{6,30}$/;

/** Encarregados de Educação e sua associação aos alunos (RN07: sem acesso à aplicação). */
function createGuardianService({ db, clock }) {
  const guardians = db.collection('guardians');
  const links = db.collection('studentGuardians');
  const students = db.collection('students');

  const linksOf = (guardianId) => links.filter((l) => l.encarregadoId === guardianId).map((l) => {
    const s = students.findById(l.alunoId);
    return { alunoId: l.alunoId, alunoNome: s ? s.nome : null, parentesco: l.parentesco };
  });

  const present = (g) => ({ ...g, alunos: linksOf(g.id) });

  function list(query = {}) {
    let items = guardians.all().slice();
    if (query.search) {
      const term = normalizeText(query.search);
      items = items.filter((g) => normalizeText(g.nome).includes(term) || g.contacto.includes(term));
    }
    if (query.alunoId) {
      const ids = new Set(links.filter((l) => l.alunoId === query.alunoId).map((l) => l.encarregadoId));
      items = items.filter((g) => ids.has(g.id));
    }
    items.sort(byName);
    const page = paginate(items, query);
    return { items: page.items.map(present), meta: page.meta };
  }

  function create(body, actor) {
    const v = new Validation(body);
    const nome = v.string('nome', { required: true, label: 'nome', max: 120 });
    const contacto = v.string('contacto', {
      required: true, label: 'contacto', max: 30, pattern: PHONE_RE,
      patternMessage: 'O campo contacto deve ser um número de telefone válido.',
    });
    const email = v.email('email', { label: 'email' });
    const observacoes = v.string('observacoes', { label: 'observações', max: 1000 });
    v.finish();

    return db.transaction(() => {
      const now = clock.now().toISOString();
      const record = guardians.insert({
        id: newId(), nome, contacto, email: email || '', observacoes: observacoes || '',
        createdBy: actor.id, createdAt: now, updatedAt: now,
      });
      return present(record);
    });
  }

  /** Associa um encarregado existente a um aluno, indicando o parentesco. */
  function linkToStudent(studentId, body, actor) {
    const student = students.findById(studentId);
    if (!student) throw new NotFoundError('Aluno não encontrado.');

    const v = new Validation(body);
    const encarregadoId = v.id('encarregadoId', { required: true, label: 'encarregadoId' });
    const parentesco = v.string('parentesco', { required: true, label: 'parentesco', max: 40 });
    v.finish();

    const guardian = guardians.findById(encarregadoId);
    if (!guardian) throw referenceError('encarregadoId', 'O encarregado de educação indicado não existe.');

    return db.transaction(() => {
      if (links.findOne((l) => l.alunoId === studentId && l.encarregadoId === encarregadoId)) {
        throw new ConflictError('Este encarregado já está associado ao aluno.');
      }
      const link = links.insert({
        id: newId(), alunoId: studentId, encarregadoId, parentesco,
        createdBy: actor.id, createdAt: clock.now().toISOString(),
      });
      return { ...link, alunoNome: student.nome, encarregadoNome: guardian.nome };
    });
  }

  function listForStudent(studentId) {
    if (!students.findById(studentId)) throw new NotFoundError('Aluno não encontrado.');
    return links.filter((l) => l.alunoId === studentId).map((l) => {
      const g = guardians.findById(l.encarregadoId);
      return g ? { ...g, parentesco: l.parentesco } : null;
    }).filter(Boolean);
  }

  return { list, create, linkToStudent, listForStudent };
}

module.exports = { createGuardianService };
