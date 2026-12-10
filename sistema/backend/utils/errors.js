'use strict';

/**
 * Erros de aplicação. Qualquer AppError lançado pelas camadas internas é
 * convertido numa resposta JSON consistente pelo tratador central de erros.
 */
class AppError extends Error {
  constructor(message, { status = 500, code = 'INTERNAL_ERROR', errors = [], headers } = {}) {
    super(message);
    this.name = this.constructor.name;
    this.status = status;
    this.code = code;
    this.errors = errors;
    this.headers = headers;
  }
}

/** 400 — campos em falta, tipos ou formatos inválidos. */
class ValidationError extends AppError {
  constructor(message = 'Dados inválidos.', errors = []) {
    super(message, { status: 400, code: 'VALIDATION_ERROR', errors });
  }
}

/** 422 — pedido bem formado que viola uma regra de negócio ou referencia registos inexistentes. */
class BusinessRuleError extends AppError {
  constructor(message, errors = []) {
    super(message, { status: 422, code: 'BUSINESS_RULE_VIOLATION', errors });
  }
}

class UnauthorizedError extends AppError {
  constructor(message = 'Autenticação necessária.') {
    super(message, { status: 401, code: 'UNAUTHENTICATED' });
  }
}

class ForbiddenError extends AppError {
  constructor(message = 'Não tem permissão para realizar esta operação.') {
    super(message, { status: 403, code: 'FORBIDDEN' });
  }
}

class NotFoundError extends AppError {
  constructor(message = 'Registo não encontrado.') {
    super(message, { status: 404, code: 'NOT_FOUND' });
  }
}

class MethodNotAllowedError extends AppError {
  constructor(allowed = []) {
    super('Método não permitido para este recurso.', {
      status: 405,
      code: 'METHOD_NOT_ALLOWED',
      headers: { Allow: allowed.join(', ') },
    });
  }
}

class ConflictError extends AppError {
  constructor(message, errors = []) {
    super(message, { status: 409, code: 'CONFLICT', errors });
  }
}

class PayloadTooLargeError extends AppError {
  constructor() {
    super('O corpo do pedido excede o tamanho máximo permitido.', {
      status: 413,
      code: 'PAYLOAD_TOO_LARGE',
      headers: { Connection: 'close' },
    });
  }
}

class UnsupportedMediaTypeError extends AppError {
  constructor() {
    super('O Content-Type deve ser application/json.', {
      status: 415,
      code: 'UNSUPPORTED_MEDIA_TYPE',
    });
  }
}

class TooManyRequestsError extends AppError {
  constructor(retryAfterSeconds) {
    super('Demasiadas tentativas. Tente novamente mais tarde.', {
      status: 429,
      code: 'TOO_MANY_REQUESTS',
      headers: { 'Retry-After': String(retryAfterSeconds) },
    });
  }
}

/** Atalho para referências a registos inexistentes enviadas no corpo do pedido. */
function referenceError(field, message) {
  return new BusinessRuleError(message, [{ field, message }]);
}

module.exports = {
  AppError, ValidationError, BusinessRuleError, UnauthorizedError, ForbiddenError,
  NotFoundError, MethodNotAllowedError, ConflictError, PayloadTooLargeError,
  UnsupportedMediaTypeError, TooManyRequestsError, referenceError,
};
