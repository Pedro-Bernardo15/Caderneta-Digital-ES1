'use strict';

const crypto = require('node:crypto');

const hashToken = (token) => crypto.createHash('sha256').update(token).digest('hex');

/**
 * Sessões guardadas na própria base de dados (colecção "sessions"), para
 * sobreviverem a reinícios e funcionarem em serverless, onde cada pedido pode
 * correr numa instância diferente.
 *
 * O token (32 bytes aleatórios) só existe na cookie do cliente; na base de
 * dados guarda-se apenas o seu SHA-256, pelo que uma fuga de dados não
 * permite personificar utilizadores. Expiram ao fim de `ttlMs`.
 */
function createSessionService({ db, config, clock }) {
  const sessions = db.collection('sessions');
  const { ttlMs } = config.session;

  const now = () => clock.now().getTime();

  function create(userId) {
    const token = crypto.randomBytes(32).toString('base64url');
    const t = now();
    db.transaction(() => {
      sessions.removeWhere((s) => s.expiresAt <= t); // limpeza de sessões expiradas
      sessions.insert({
        id: hashToken(token), userId, createdAt: new Date(t).toISOString(), expiresAt: t + ttlMs,
      });
    });
    return { token, maxAgeSeconds: Math.floor(ttlMs / 1000) };
  }

  /** Devolve a sessão válida ou null. Só lê (não altera a base de dados). */
  function validate(token) {
    const session = sessions.findById(hashToken(token));
    return session && session.expiresAt > now() ? session : null;
  }

  function destroy(token) {
    const id = hashToken(token);
    if (!sessions.findById(id)) return;
    db.transaction(() => { sessions.remove(id); });
  }

  /** Termina todas as sessões de um utilizador (opcionalmente poupando uma). */
  function destroyForUser(userId, { except } = {}) {
    const keep = except ? hashToken(except) : null;
    const target = (s) => s.userId === userId && s.id !== keep;
    if (sessions.count(target) === 0) return;
    db.transaction(() => { sessions.removeWhere(target); });
  }

  return { create, validate, destroy, destroyForUser };
}

module.exports = { createSessionService };
