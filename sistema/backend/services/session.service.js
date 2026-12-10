'use strict';

const crypto = require('node:crypto');

const hashToken = (token) => crypto.createHash('sha256').update(token).digest('hex');

/**
 * Sessões em memória. O token (32 bytes aleatórios) só existe na cookie do
 * cliente; no servidor guarda-se apenas o seu SHA-256. Expiram por inactividade
 * e por duração máxima absoluta. Reiniciar o servidor termina as sessões.
 */
function createSessionService({ config, clock }) {
  const sessions = new Map();
  const { ttlMs, idleTimeoutMs } = config.session;

  const now = () => clock.now().getTime();

  function purgeExpired() {
    const t = now();
    for (const [key, s] of sessions) {
      if (t - s.createdAt > ttlMs || t - s.lastSeen > idleTimeoutMs) sessions.delete(key);
    }
  }

  function create(userId) {
    purgeExpired();
    const token = crypto.randomBytes(32).toString('base64url');
    const t = now();
    sessions.set(hashToken(token), { userId, createdAt: t, lastSeen: t });
    return { token, maxAgeSeconds: Math.floor(ttlMs / 1000) };
  }

  /** Devolve a sessão válida (renovando a inactividade) ou null. */
  function validate(token) {
    const key = hashToken(token);
    const session = sessions.get(key);
    if (!session) return null;
    const t = now();
    if (t - session.createdAt > ttlMs || t - session.lastSeen > idleTimeoutMs) {
      sessions.delete(key);
      return null;
    }
    session.lastSeen = t;
    return session;
  }

  function destroy(token) {
    sessions.delete(hashToken(token));
  }

  /** Termina todas as sessões de um utilizador (opcionalmente poupando uma). */
  function destroyForUser(userId, { except } = {}) {
    const keep = except ? hashToken(except) : null;
    for (const [key, s] of sessions) {
      if (s.userId === userId && key !== keep) sessions.delete(key);
    }
  }

  return { create, validate, destroy, destroyForUser };
}

module.exports = { createSessionService };
