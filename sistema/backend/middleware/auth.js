'use strict';

const { parseCookies } = require('../utils/cookies');
const { UnauthorizedError, ForbiddenError } = require('../utils/errors');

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

  return { authenticate, authorize, protect };
}

module.exports = { createAuthMiddleware };
