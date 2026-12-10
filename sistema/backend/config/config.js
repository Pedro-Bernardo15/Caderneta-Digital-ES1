'use strict';

const path = require('node:path');

function toInt(value, fallback) {
  const n = Number.parseInt(value, 10);
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

function toList(value, fallback) {
  if (value === undefined) return fallback;
  return String(value).split(',').map((s) => s.trim()).filter(Boolean);
}

function isPlainObject(v) {
  return v !== null && typeof v === 'object' && !Array.isArray(v);
}

function mergeDeep(base, overrides) {
  const result = { ...base };
  for (const [key, value] of Object.entries(overrides || {})) {
    result[key] = isPlainObject(value) && isPlainObject(base[key])
      ? mergeDeep(base[key], value)
      : value;
  }
  return result;
}

/**
 * Cria a configuração da aplicação. Os valores vêm de variáveis de ambiente
 * (com predefinições seguras para desenvolvimento) e podem ser sobrepostos
 * programaticamente (usado pelos testes).
 */
function createConfig(overrides = {}) {
  const env = process.env;
  const isProduction = env.NODE_ENV === 'production';

  const defaults = {
    env: env.NODE_ENV || 'development',
    port: toInt(env.PORT, 3000),
    host: env.HOST || '127.0.0.1',
    dbPath: path.resolve(env.DB_PATH || path.join(__dirname, '..', 'data', 'database.json')),
    timezone: env.APP_TIMEZONE || 'Africa/Luanda',
    seedDemoData: env.SEED_DEMO_DATA !== 'false',
    logLevel: env.LOG_LEVEL || 'info',
    logRequests: env.LOG_REQUESTS !== 'false',
    maxBodyBytes: 1024 * 1024,
    corsOrigins: toList(env.CORS_ORIGINS, [
      'http://localhost:4200',
      'http://localhost:5173',
      'http://localhost:3001',
    ]),
    session: {
      cookieName: 'caderneta_sid',
      ttlMs: 8 * 60 * 60 * 1000,
      idleTimeoutMs: 2 * 60 * 60 * 1000,
      sameSite: 'Strict',
      cookieSecure: env.COOKIE_SECURE
        ? env.COOKIE_SECURE === 'true'
        : isProduction,
    },
    login: {
      maxAttempts: 5,
      lockMs: 15 * 60 * 1000,
    },
    deadlines: {
      reminderDaysBefore: toInt(env.REMINDER_DAYS, 3),
      checkIntervalMs: toInt(env.DEADLINE_CHECK_MINUTES, 60) * 60 * 1000,
    },
  };

  return mergeDeep(defaults, overrides);
}

module.exports = { createConfig };
