'use strict';

const { MethodNotAllowedError, NotFoundError, ValidationError } = require('../utils/errors');
const { readJsonBody, sendResult } = require('../utils/http');
const { applySecurityHeaders, applyCors, assertTrustedOrigin } = require('./security');
const { sendError } = require('./errorHandler');

const BODY_METHODS = new Set(['POST', 'PUT', 'PATCH']);

/**
 * Pipeline de cada pedido:
 * cabeçalhos → CORS → origem → rota → middleware (auth/permissões)
 * → corpo JSON → controlador → resposta.
 * O corpo só é lido depois da autenticação/autorização.
 */
function createRequestHandler({ router, config, logger }) {
  return async function handleRequest(req, res) {
    const startedAt = Date.now();
    if (config.logRequests) {
      res.on('finish', () => {
        logger.info(`${req.method} ${req.url} ${res.statusCode} ${Date.now() - startedAt}ms`);
      });
    }

    try {
      applySecurityHeaders(res);
      if (applyCors(req, res, config)) return;
      assertTrustedOrigin(req, config);

      let url;
      try {
        url = new URL(req.url, 'http://localhost');
      } catch {
        throw new ValidationError('URL inválido.');
      }
      req.path = url.pathname;
      req.query = Object.fromEntries(url.searchParams);
      req.body = {};

      const { route, params, allowed } = router.resolve(req.method, url.pathname);
      if (!route) {
        if (allowed.length > 0) throw new MethodNotAllowedError(allowed);
        throw new NotFoundError('Rota não encontrada.');
      }
      req.params = params;

      const middleware = route.handlers.slice(0, -1);
      const controller = route.handlers[route.handlers.length - 1];

      for (const step of middleware) await step(req, res);
      if (BODY_METHODS.has(req.method)) req.body = await readJsonBody(req, config.maxBodyBytes);

      sendResult(res, await controller(req, res));
    } catch (error) {
      sendError(res, error, logger);
    }
  };
}

module.exports = { createRequestHandler };
