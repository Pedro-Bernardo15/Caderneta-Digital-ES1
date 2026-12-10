'use strict';

const MAX_ENTRIES = 10000;

/**
 * Limita tentativas de login falhadas por (username, IP) para dificultar
 * ataques de força bruta. Após `maxAttempts` falhas o par fica bloqueado
 * durante `lockMs`.
 */
class LoginThrottle {
  constructor({ maxAttempts, lockMs, clock }) {
    this.maxAttempts = maxAttempts;
    this.lockMs = lockMs;
    this.clock = clock;
    this.entries = new Map();
  }

  _key(username, ip) {
    return `${String(username).toLowerCase()}|${ip}`;
  }

  _now() {
    return this.clock.now().getTime();
  }

  /** Milissegundos que faltam para o desbloqueio (0 se não está bloqueado). */
  remainingLockMs(username, ip) {
    const key = this._key(username, ip);
    const entry = this.entries.get(key);
    if (!entry || !entry.lockedUntil) return 0;
    const left = entry.lockedUntil - this._now();
    if (left <= 0) {
      this.entries.delete(key);
      return 0;
    }
    return left;
  }

  recordFailure(username, ip) {
    if (this.entries.size > MAX_ENTRIES) this.entries.clear();
    const key = this._key(username, ip);
    const entry = this.entries.get(key) || { count: 0, lockedUntil: 0 };
    entry.count += 1;
    if (entry.count >= this.maxAttempts) {
      entry.lockedUntil = this._now() + this.lockMs;
      entry.count = 0;
    }
    this.entries.set(key, entry);
  }

  recordSuccess(username, ip) {
    this.entries.delete(this._key(username, ip));
  }
}

module.exports = { LoginThrottle };
