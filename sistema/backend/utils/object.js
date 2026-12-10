'use strict';

function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

/** Remove as chaves cujo valor é undefined (campos não enviados em actualizações parciais). */
function definedOnly(object) {
  return Object.fromEntries(Object.entries(object).filter(([, v]) => v !== undefined));
}

module.exports = { isPlainObject, definedOnly };
