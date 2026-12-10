'use strict';

const { MethodNotAllowedError, NotFoundError, ValidationError } = require('../utils/errors');
const { readJsonBody, sendResult } = require('../utils/http');
const { applySecurityHeaders, applyCors, assertTrustedOrigin } = require('./security');
const { sendError } = require('./errorHandler');

const BODY_METHODS = new Set(['POST', 'PUT', 'PATCH']);

/**
 * Pipeline de cada pedido:
 * cabeçalhos → CORS → origem → [acesso exclusivo à BD: rota → middleware
 * (auth/permissões) → corpo JSON → controlador → gravação] → resposta.
 *
 * A resposta só é enviada depois de as alterações estarem gravadas, o que é
 * essencial em serverless (a função pode ser congelada logo após responder).
 * O corpo só é lido depois da autenticação/autorização.
 */
function createRequestHandler({ router, config, logger, db }) {
  async function processRequest(req, res, url) {
    try {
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

      return { result: await controller(req, res) };
    } catch (error) {
      // O erro é devolvido (e não lançado) para que as alterações já
      // confirmadas, como terminar uma sessão inválida, também sejam gravadas.
      return { error };
    }
  }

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

      const outcome = await db.exclusive(() => processRequest(req, res, url));
      if (outcome.error) throw outcome.error;
      sendResult(res, outcome.result);
    } catch (error) {
      sendError(res, error, logger);
    }
  };
}

module.exports = { createRequestHandler };
