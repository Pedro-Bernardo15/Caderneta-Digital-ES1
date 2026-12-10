'use strict';

const crypto = require('node:crypto');
const { parseCookies } = require('../utils/cookies');
const { UnauthorizedError, ForbiddenError } = require('../utils/errors');

/** Comparação em tempo constante (compara os SHA-256 para igualar os tamanhos). */
function safeEqual(a, b) {
  const hash = (value) => crypto.createHash('sha256').update(String(value)).digest();
  return crypto.timingSafeEqual(hash(a), hash(b));
}

/**
 * Autenticação e autorização.
 *
 * O perfil (role) é sempre lido da base de dados a cada pedido — nunca da
 * cookie nem do corpo do pedido — pelo que o backend é a autoridade final.
 */
function createAuthMiddleware({ config, sessions, users }) {
  async function authenticate(req) {
    const cookies = parseCookies(req.headers.cookie);
    const token = cookies[config.session.cookieName];
    const session = token ? sessions.validate(token) : null;
    if (!session) throw new UnauthorizedError();

    const user = users.findActiveById(session.userId);
    if (!user) {
      sessions.destroy(token);
      throw new UnauthorizedError();
    }
    req.user = user;
    req.sessionToken = token;
  }

  const authorize = (roles) => (req) => {
    if (!roles.includes(req.user.role)) throw new ForbiddenError();
  };

  /** Cadeia de middleware: autenticação + (opcionalmente) autorização por perfil. */
  const protect = (roles) => (roles ? [authenticate, authorize(roles)] : [authenticate]);

  /**
   * Rotas chamadas pelo Vercel Cron: exigem `Authorization: Bearer <CRON_SECRET>`.
   * Sem CRON_SECRET configurado a rota fica desactivada.
   */
  function requireCronSecret(req) {
    const secret = config.cronSecret;
    if (!secret || !safeEqual(req.headers.authorization || '', `Bearer ${secret}`)) {
      throw new UnauthorizedError('Não autorizado.');
    }
  }

  return { authenticate, authorize, protect, requireCronSecret };
}

module.exports = { createAuthMiddleware };
