'use strict';

/**
 * IP do cliente. Só se confia em X-Forwarded-For quando o servidor está
 * atrás de um proxy conhecido (config.trustProxy), senão qualquer cliente
 * poderia forjá-lo para fugir ao bloqueio de tentativas de login.
 */
function clientIp(req, config) {
  if (config.trustProxy) {
    const forwarded = req.headers['x-forwarded-for'];
    if (typeof forwarded === 'string' && forwarded.trim() !== '') return forwarded.split(',')[0].trim();
  }
  return req.socket.remoteAddress || 'unknown';
}

module.exports = { clientIp };
