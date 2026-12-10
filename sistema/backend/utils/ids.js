'use strict';

const crypto = require('node:crypto');

/** Identificador opaco e não sequencial (evita enumeração de registos). */
function newId() {
  return crypto.randomUUID();
}

module.exports = { newId };
