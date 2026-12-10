'use strict';

const { AppError } = require('../utils/errors');
const { sendJson } = require('../utils/http');

/**
 * Tratador central de erros. Erros esperados (AppError) são devolvidos com a
 * mensagem original; qualquer outro erro é registado no servidor e devolvido
 * como mensagem genérica, sem expor detalhes internos.
 */
function sendError(res, error, logger) {
  if (res.headersSent) {
    res.end();
    return;
  }
  if (error instanceof AppError) {
    sendJson(res, error.status, {
      success: false,
      message: error.message,
      errors: error.errors,
    }, error.headers);
    return;
  }
  logger.error('Erro inesperado:', error);
  sendJson(res, 500, {
    success: false,
    message: 'Erro interno do servidor.',
    errors: [],
  });
}

module.exports = { sendError };
