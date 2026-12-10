'use strict';

const { Validation } = require('../utils/validators');
const { UnauthorizedError, TooManyRequestsError } = require('../utils/errors');
const { verifyPassword, getDummyHash } = require('../utils/password');

function createAuthService({ sessions, users, throttle }) {
  /**
   * Login por username + palavra-passe. As falhas devolvem sempre a mesma
   * mensagem genérica (utilizador inexistente, palavra-passe errada ou conta
   * inactiva), para não revelar que contas existem.
   */
  async function login(body, { ip }) {
    const v = new Validation(body);
    const username = v.string('username', { required: true, label: 'username', max: 80 });
    const password = v.password('password', { required: true, label: 'password' });
    v.finish();

    const lockedMs = throttle.remainingLockMs(username, ip);
    if (lockedMs > 0) throw new TooManyRequestsError(Math.ceil(lockedMs / 1000));

    const user = users.findByUsername(username);
    // Verifica sempre um hash (real ou descartável) para igualar os tempos de resposta.
    const hash = user ? user.passwordHash : await getDummyHash();
    const passwordOk = await verifyPassword(password, hash);

    if (!user || !passwordOk || !user.activo) {
      throttle.recordFailure(username, ip);
      throw new UnauthorizedError('Credenciais inválidas.');
    }

    throttle.recordSuccess(username, ip);
    const { token, maxAgeSeconds } = sessions.create(user.id);
    return { user: users.toPublicUser(user), token, maxAgeSeconds };
  }

  function logout(token) {
    if (token) sessions.destroy(token);
  }

  return { login, logout };
}

module.exports = { createAuthService };
