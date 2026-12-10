'use strict';

const { ForbiddenError } = require('../utils/errors');

const STATE_CHANGING = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

/** Cabeçalhos de endurecimento (a API só devolve JSON). */
function applySecurityHeaders(res) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('Content-Security-Policy', "default-src 'none'; frame-ancestors 'none'");
  res.setHeader('Cache-Control', 'no-store');
}

/**
 * CORS com lista explícita de origens (necessário para cookies com credenciais).
 * Devolve true se o pedido era um pré-pedido OPTIONS já respondido.
 */
function applyCors(req, res, config) {
  const origin = req.headers.origin;
  const allowed = Boolean(origin) && config.corsOrigins.includes(origin);

  if (allowed) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Vary', 'Origin');
  }

  if (req.method === 'OPTIONS') {
    if (allowed) {
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
      res.setHeader('Access-Control-Max-Age', '600');
    }
    res.writeHead(204);
    res.end();
    return true;
  }
  return false;
}

/**
 * Defesa em profundidade contra CSRF (além de SameSite): pedidos que alteram
 * dados e trazem um Origin desconhecido são recusados.
 */
function assertTrustedOrigin(req, config) {
  const origin = req.headers.origin;
  if (!origin || !STATE_CHANGING.has(req.method)) return;
  if (config.corsOrigins.includes(origin)) return;
  try {
    if (new URL(origin).host === req.headers.host) return;
  } catch {
    // origem malformada: recusada abaixo
  }
  throw new ForbiddenError('Origem do pedido não autorizada.');
}

module.exports = { applySecurityHeaders, applyCors, assertTrustedOrigin };
