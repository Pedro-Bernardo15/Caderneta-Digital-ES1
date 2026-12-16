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
  // Na Vercel o NODE_ENV não é definido automaticamente: `VERCEL` é que marca
  // que estamos num servidor publicado e não numa máquina de desenvolvimento.
  const isDeployed = isProduction || Boolean(env.VERCEL);
  const sameSite = { strict: 'Strict', lax: 'Lax', none: 'None' }[
    String(env.COOKIE_SAMESITE || 'strict').toLowerCase()
  ] || 'Strict';

  const defaults = {
    env: env.NODE_ENV || 'development',
    port: toInt(env.PORT, 3000),
    host: env.HOST || '127.0.0.1',
    // 'file' = data/database.json (local) · 'supabase' = Postgres no Supabase.
    // É escolhido automaticamente: Supabase só se as duas variáveis estiverem definidas.
    storage: 'file',
    dbPath: path.resolve(env.DB_PATH || path.join(__dirname, '..', 'data', 'database.json')),
    supabase: {
      url: env.SUPABASE_URL || null,
      serviceKey: env.SUPABASE_SERVICE_KEY || env.SUPABASE_SECRET_KEY || env.SUPABASE_SERVICE_ROLE_KEY || null,
    },
    timezone: env.APP_TIMEZONE || 'Africa/Luanda',
    // Dados escolares fictícios (alunos, ocorrências, medidas...). Só são
    // criados em desenvolvimento; num servidor publicado têm de ser pedidos
    // explicitamente com SEED_DEMO_DATA=true. Sem isto, uma base de dados nova
    // na Vercel aparecia cheia de dados de demonstração.
    seedDemoData: env.SEED_DEMO_DATA === undefined ? !isDeployed : env.SEED_DEMO_DATA === 'true',
    // Primeiro Coordenador, criado quando ainda não há utilizadores. Se existir,
    // as contas públicas de demonstração NÃO são criadas.
    initialAdmin: env.ADMIN_USERNAME && env.ADMIN_PASSWORD
      ? {
        nome: env.ADMIN_NAME || 'Coordenador de Turno',
        username: env.ADMIN_USERNAME,
        password: env.ADMIN_PASSWORD,
      }
      : null,
    // Segredo do Vercel Cron (verificação diária de prazos). Sem ele, a rota fica desactivada.
    cronSecret: env.CRON_SECRET || null,
    // Atrás de um proxy (Vercel) o IP real vem em X-Forwarded-For.
    trustProxy: env.TRUST_PROXY ? env.TRUST_PROXY === 'true' : Boolean(env.VERCEL),
    logLevel: env.LOG_LEVEL || 'info',
    logRequests: env.LOG_REQUESTS !== 'false',
    maxBodyBytes: 1024 * 1024,
    // Origens sempre aceites (locais + frontend publicado na Vercel). As que
    // vierem em CORS_ORIGINS são acrescentadas, para não depender de uma única
    // variável estar bem configurada no painel.
    corsOrigins: [...new Set([
      ...toList(env.CORS_ORIGINS, []),
      'http://localhost:4200',
      'http://localhost:5173',
      'http://localhost:3001',
      'https://caderneta-digital-es1-frontend.vercel.app',
    ])],
    session: {
      cookieName: 'caderneta_sid',
      ttlMs: 8 * 60 * 60 * 1000,
      sameSite,
      cookieSecure: env.COOKIE_SECURE ? env.COOKIE_SECURE === 'true' : isProduction,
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

  const config = mergeDeep(defaults, overrides);
  if (!Object.hasOwn(overrides, 'storage')) {
    config.storage = config.supabase.url && config.supabase.serviceKey ? 'supabase' : 'file';
  }
  // Cookies SameSite=None só são aceites pelos browsers se forem Secure.
  if (config.session.sameSite === 'None') config.session.cookieSecure = true;
  return config;
}

module.exports = { createConfig };
