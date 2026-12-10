'use strict';

/**
 * Paginação opcional: sem `limit`/`page` devolve tudo (apenas com `meta.total`).
 */
function paginate(items, query = {}) {
  const total = items.length;
  if (query.limit === undefined && query.page === undefined) {
    return { items, meta: { total } };
  }
  const limit = Math.min(Math.max(Number.parseInt(query.limit, 10) || 20, 1), 200);
  const page = Math.max(Number.parseInt(query.page, 10) || 1, 1);
  const start = (page - 1) * limit;
  return {
    items: items.slice(start, start + limit),
    meta: { total, page, limit, totalPages: Math.max(Math.ceil(total / limit), 1) },
  };
}

module.exports = { paginate };
