'use strict';

const { ROLES, ROLE_VALUES } = require('../config/constants');
const { Validation } = require('../utils/validators');
const {
  ConflictError, NotFoundError, BusinessRuleError, ValidationError,
} = require('../utils/errors');
const { hashPassword } = require('../utils/password');
const { newId } = require('../utils/ids');
const { paginate } = require('../utils/pagination');
const { definedOnly } = require('../utils/object');
const { normalizeText, byName } = require('../utils/text');

/** Nunca expõe o passwordHash. */
function toPublicUser(user) {
  return {
    id: user.id,
    nome: user.nome,
    username: user.username,
    role: user.role,
    activo: user.activo,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}

const USERNAME_RE = /^[a-zA-Z0-9._-]+$/;

/** Gestão de contas (RN04: apenas o Coordenador de Turno — imposto nas rotas). */
function createUserService({ db, clock, sessions }) {
  const users = db.collection('users');

  const sameUsername = (a, b) => a.toLowerCase() === b.toLowerCase();
  const findByUsername = (username) => users.findOne((u) => sameUsername(u.username, String(username)));
  /**
   * Para autenticação: prefere a conta ACTIVA. Protege o login caso existam
   * usernames repetidos (ex.: arranques simultâneos que criaram a mesma conta
   * duas vezes) — sem isto, o login podia calhar na cópia desactivada e falhar.
   */
  const findActiveByUsername = (username) => users.findOne(
    (u) => sameUsername(u.username, String(username)) && u.activo,
  );
  const findActiveById = (id) => {
    const user = users.findById(id);
    return user && user.activo ? user : null;
  };
  const countActiveCoordinators = (exceptId) => users.count(
    (u) => u.id !== exceptId && u.role === ROLES.COORDENADOR && u.activo,
  );

  function list(query = {}) {
    let items = users.all().slice();
    if (query.role) items = items.filter((u) => u.role === query.role);
    if (query.activo === 'true' || query.activo === 'false') {
      items = items.filter((u) => u.activo === (query.activo === 'true'));
    }
    if (query.search) {
      const term = normalizeText(query.search);
      items = items.filter((u) => normalizeText(u.nome).includes(term)
        || normalizeText(u.username).includes(term));
    }
    items.sort(byName);
    const page = paginate(items, query);
    return { items: page.items.map(toPublicUser), meta: page.meta };
  }

  function getById(id) {
    const user = users.findById(id);
    if (!user) throw new NotFoundError('Utilizador não encontrado.');
    return toPublicUser(user);
  }

  async function create(body) {
    const v = new Validation(body);
    const nome = v.string('nome', { required: true, label: 'nome', max: 120 });
    const username = v.string('username', {
      required: true, label: 'username', min: 3, max: 40, pattern: USERNAME_RE,
      patternMessage: 'O campo username só pode conter letras, números, ponto, hífen e sublinhado.',
    });
    const password = v.password('password', { required: true, label: 'password', enforcePolicy: true });
    const role = v.enumValue('role', ROLE_VALUES, { required: true, label: 'role' });
    const activo = v.boolean('activo', { label: 'activo' });
    v.finish();

    if (findByUsername(username)) throw new ConflictError('Já existe um utilizador com esse username.');
    const passwordHash = await hashPassword(password);
    const now = clock.now().toISOString();

    return db.transaction(() => {
      // Nova verificação: outro pedido pode ter criado o username durante o hashing.
      if (findByUsername(username)) throw new ConflictError('Já existe um utilizador com esse username.');
      const user = users.insert({
        id: newId(), nome, username, passwordHash, role,
        activo: activo === undefined ? true : activo,
        createdAt: now, updatedAt: now,
      });
      return toPublicUser(user);
    });
  }

  async function update(id, body, actor, { sessionToken } = {}) {
    const existing = users.findById(id);
    if (!existing) throw new NotFoundError('Utilizador não encontrado.');

    const v = new Validation(body, { partial: true });
    const changes = definedOnly({
      nome: v.string('nome', { required: true, label: 'nome', max: 120 }),
      username: v.string('username', {
        required: true, label: 'username', min: 3, max: 40, pattern: USERNAME_RE,
        patternMessage: 'O campo username só pode conter letras, números, ponto, hífen e sublinhado.',
      }),
      role: v.enumValue('role', ROLE_VALUES, { required: true, label: 'role' }),
      activo: v.boolean('activo', { label: 'activo' }),
    });
    const password = v.password('password', { label: 'password', enforcePolicy: true });
    v.finish();

    if (Object.keys(changes).length === 0 && password === undefined) {
      throw new ValidationError('Indique pelo menos um campo para actualizar.');
    }

    // Um Coordenador não se pode retirar a si próprio o acesso à gestão de
    // contas: evita ficar sem ninguém capaz de reactivar contas.
    const isSelf = Boolean(actor) && actor.id === id;
    if (isSelf && changes.activo === false) {
      throw new BusinessRuleError('Não pode desactivar a sua própria conta. Peça a outro Coordenador de Turno para o fazer.');
    }
    if (isSelf && changes.role !== undefined && changes.role !== existing.role) {
      throw new BusinessRuleError('Não pode alterar o perfil da sua própria conta. Peça a outro Coordenador de Turno para o fazer.');
    }

    if (changes.username) {
      const clash = findByUsername(changes.username);
      if (clash && clash.id !== id) throw new ConflictError('Já existe um utilizador com esse username.');
    }

    // Tem de restar sempre um Coordenador activo, senão ninguém gere contas.
    const staysCoordinator = (changes.role ?? existing.role) === ROLES.COORDENADOR
      && (changes.activo ?? existing.activo);
    if (existing.role === ROLES.COORDENADOR && existing.activo && !staysCoordinator
      && countActiveCoordinators(id) === 0) {
      throw new BusinessRuleError('Tem de existir pelo menos um Coordenador de Turno activo.');
    }

    const passwordHash = password === undefined ? undefined : await hashPassword(password);
    const now = clock.now().toISOString();

    const updated = db.transaction(() => {
      const clash = changes.username ? findByUsername(changes.username) : null;
      if (clash && clash.id !== id) throw new ConflictError('Já existe um utilizador com esse username.');
      return users.update(id, definedOnly({ ...changes, passwordHash, updatedAt: now }));
    });

    // Alterações de perfil, estado ou palavra-passe invalidam as sessões existentes.
    const sensitive = (changes.role !== undefined && changes.role !== existing.role)
      || changes.activo === false
      || passwordHash !== undefined;
    if (sensitive) {
      sessions.destroyForUser(id, { except: actor.id === id ? sessionToken : undefined });
    }
    return toPublicUser(updated);
  }

  return {
    list, getById, create, update, findByUsername, findActiveByUsername, findActiveById, toPublicUser,
  };
}

module.exports = { createUserService, toPublicUser };
