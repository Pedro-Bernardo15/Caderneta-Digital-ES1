'use strict';

/** Minúsculas e sem acentos, para pesquisas tolerantes. */
function normalizeText(value) {
  return String(value).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

const byName = (a, b) => a.nome.localeCompare(b.nome, 'pt');

module.exports = { normalizeText, byName };
