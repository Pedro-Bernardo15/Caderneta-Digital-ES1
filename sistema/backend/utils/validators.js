'use strict';

const { ValidationError } = require('./errors');
const { isValidDateString, isValidDateTimeString } = require('./dates');
const { isPlainObject } = require('./object');

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validação de corpos de pedidos. Acumula todos os erros e lança um único
 * ValidationError em `finish()`.
 *
 * Em modo `partial` (actualizações) os campos obrigatórios só são exigidos se
 * forem enviados, mas nunca podem ser esvaziados.
 */
class Validation {
  constructor(body, { today, partial = false } = {}) {
    if (!isPlainObject(body)) {
      throw new ValidationError('O corpo do pedido deve ser um objecto JSON.');
    }
    this.body = body;
    this.today = today;
    this.partial = partial;
    this.errors = [];
  }

  has(field) {
    return Object.prototype.hasOwnProperty.call(this.body, field) && this.body[field] !== undefined;
  }

  fail(field, message) {
    this.errors.push({ field, message });
    return undefined;
  }

  /** Lê o campo e regista o erro de "obrigatório" quando aplicável. */
  _read(field, { label = field, required = false, requiredMessage } = {}) {
    const message = requiredMessage || `O campo ${label} é obrigatório.`;
    if (!this.has(field)) {
      if (required && !this.partial) this.fail(field, message);
      return { skip: true, nullish: false };
    }
    const value = this.body[field];
    if (value === null) {
      if (required) this.fail(field, message);
      return { skip: true, nullish: true };
    }
    return { skip: false, value, message };
  }

  string(field, opts = {}) {
    const { label = field, required = false, min = 1, max = 500, pattern, patternMessage } = opts;
    const r = this._read(field, opts);
    if (r.skip) return r.nullish && !required ? '' : undefined;
    if (typeof r.value !== 'string') return this.fail(field, `O campo ${label} deve ser texto.`);
    const value = r.value.trim();
    if (value === '') return required ? this.fail(field, r.message) : '';
    if (value.length < min || value.length > max) {
      return this.fail(field, `O campo ${label} deve ter entre ${min} e ${max} caracteres.`);
    }
    if (pattern && !pattern.test(value)) {
      return this.fail(field, patternMessage || `O campo ${label} tem um formato inválido.`);
    }
    return value;
  }

  id(field, opts = {}) {
    return this.string(field, { ...opts, max: 100 });
  }

  email(field, opts = {}) {
    const value = this.string(field, { ...opts, max: 254 });
    if (value && !EMAIL_RE.test(value)) {
      return this.fail(field, `O campo ${opts.label || field} deve ser um email válido.`);
    }
    return value;
  }

  /** Palavra-passe: nunca é "trimmed"; a política só se aplica na criação/alteração. */
  password(field, { label = field, required = false, enforcePolicy = false, requiredMessage } = {}) {
    const r = this._read(field, { label, required, requiredMessage });
    if (r.skip) return undefined;
    if (typeof r.value !== 'string' || r.value.length === 0) return this.fail(field, r.message);
    if (r.value.length > 128) return this.fail(field, `O campo ${label} não pode exceder 128 caracteres.`);
    if (enforcePolicy) {
      if (r.value.length < 8) return this.fail(field, `O campo ${label} deve ter pelo menos 8 caracteres.`);
      if (!/[A-Za-z]/.test(r.value) || !/\d/.test(r.value)) {
        return this.fail(field, `O campo ${label} deve conter letras e números.`);
      }
    }
    return r.value;
  }

  date(field, opts = {}) {
    const { label = field, allowFuture = false, min } = opts;
    const r = this._read(field, opts);
    if (r.skip) return undefined;
    if (!isValidDateString(r.value)) {
      return this.fail(field, `O campo ${label} deve ser uma data válida (AAAA-MM-DD).`);
    }
    if (!allowFuture && this.today && r.value > this.today) {
      return this.fail(field, `O campo ${label} não pode ser uma data futura.`);
    }
    if (min && r.value < min) {
      return this.fail(field, `O campo ${label} não pode ser anterior a ${min}.`);
    }
    return r.value;
  }

  dateTime(field, opts = {}) {
    const { label = field, allowFuture = false } = opts;
    const r = this._read(field, opts);
    if (r.skip) return undefined;
    if (!isValidDateTimeString(r.value)) {
      return this.fail(field, `O campo ${label} deve ser uma data válida (AAAA-MM-DD ou AAAA-MM-DDTHH:mm).`);
    }
    if (!allowFuture && this.today && r.value.slice(0, 10) > this.today) {
      return this.fail(field, `O campo ${label} não pode ser uma data futura.`);
    }
    return r.value;
  }

  enumValue(field, allowed, opts = {}) {
    const { label = field } = opts;
    const r = this._read(field, opts);
    if (r.skip) return undefined;
    if (typeof r.value !== 'string' || !allowed.includes(r.value)) {
      return this.fail(field, `O campo ${label} deve ser um de: ${allowed.join(', ')}.`);
    }
    return r.value;
  }

  boolean(field, opts = {}) {
    const { label = field } = opts;
    const r = this._read(field, opts);
    if (r.skip) return undefined;
    if (typeof r.value !== 'boolean') return this.fail(field, `O campo ${label} deve ser verdadeiro ou falso.`);
    return r.value;
  }

  /** Lista de identificadores únicos. `min` e `minMessage` suportam RN01. */
  idArray(field, opts = {}) {
    const { label = field, min = 0, minMessage } = opts;
    const r = this._read(field, { ...opts, requiredMessage: opts.requiredMessage || minMessage });
    if (r.skip) return undefined;
    if (!Array.isArray(r.value)) return this.fail(field, `O campo ${label} deve ser uma lista.`);
    const ids = [];
    for (const item of r.value) {
      if (typeof item !== 'string' || item.trim() === '' || item.length > 100) {
        return this.fail(field, `O campo ${label} deve conter apenas identificadores válidos.`);
      }
      const id = item.trim();
      if (!ids.includes(id)) ids.push(id);
    }
    if (ids.length < min) {
      return this.fail(field, minMessage || `O campo ${label} deve ter pelo menos ${min} elemento(s).`);
    }
    return ids;
  }

  /** Lista de textos (ex.: testemunhas, que podem ser professores — RN08). */
  stringArray(field, opts = {}) {
    const { label = field, maxItems = 50, itemMax = 200 } = opts;
    const r = this._read(field, opts);
    if (r.skip) return r.nullish ? [] : undefined;
    if (!Array.isArray(r.value) || r.value.length > maxItems) {
      return this.fail(field, `O campo ${label} deve ser uma lista com no máximo ${maxItems} elementos.`);
    }
    const items = [];
    for (const item of r.value) {
      if (typeof item !== 'string' || item.trim().length > itemMax) {
        return this.fail(field, `O campo ${label} deve conter apenas textos até ${itemMax} caracteres.`);
      }
      if (item.trim() !== '') items.push(item.trim());
    }
    return items;
  }

  finish() {
    if (this.errors.length === 0) return;
    const message = this.errors.length === 1
      ? this.errors[0].message
      : `Existem ${this.errors.length} erros de validação.`;
    throw new ValidationError(message, this.errors);
  }
}

module.exports = { Validation };
