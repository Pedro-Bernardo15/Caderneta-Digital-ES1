'use strict';

const {
  PayloadTooLargeError, UnsupportedMediaTypeError, ValidationError,
} = require('./errors');

function respond(status, data, { message, meta, headers } = {}) {
  const body = { success: true };
  if (message) body.message = message;
  if (data !== undefined) body.data = data;
  if (meta) body.meta = meta;
  return { status, body, headers };
}

/** Respostas de sucesso devolvidas pelos controladores. */
const ok = (data, options) => respond(200, data, options);
const created = (data, options) => respond(201, data, options);

function sendJson(res, status, body, headers = {}) {
  const payload = JSON.stringify(body);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(payload),
    ...headers,
  });
  res.end(payload);
}

function sendResult(res, result) {
  if (!result) {
    res.writeHead(204);
    res.end();
    return;
  }
  sendJson(res, result.status, result.body, result.headers);
}

/** Lê e valida o corpo JSON. Corpo vazio equivale a {}. */
async function readJsonBody(req, maxBytes) {
  const declared = Number.parseInt(req.headers['content-length'] || '0', 10);
  if (declared > maxBytes) throw new PayloadTooLargeError();

  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > maxBytes) throw new PayloadTooLargeError();
    chunks.push(chunk);
  }
  if (size === 0) return {};

  const type = (req.headers['content-type'] || '').split(';')[0].trim().toLowerCase();
  if (type !== 'application/json') throw new UnsupportedMediaTypeError();
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    throw new ValidationError('O corpo do pedido não contém JSON válido.');
  }
}

module.exports = { ok, created, sendJson, sendResult, readJsonBody };
