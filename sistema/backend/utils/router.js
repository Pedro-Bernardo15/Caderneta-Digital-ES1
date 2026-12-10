'use strict';

const { ValidationError } = require('./errors');

function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Router mínimo com parâmetros de caminho (/api/students/:id).
 * Cada rota tem uma cadeia de handlers: os primeiros são middleware (lançam
 * erro para interromper) e o último é o controlador, que devolve a resposta.
 */
class Router {
  constructor() {
    this.routes = [];
  }

  add(method, pattern, handlers) {
    const keys = [];
    const source = pattern.split('/').map((segment) => {
      if (segment.startsWith(':')) {
        keys.push(segment.slice(1));
        return '([^/]+)';
      }
      return escapeRegex(segment);
    }).join('/');
    this.routes.push({
      method, pattern, keys, handlers, regex: new RegExp(`^${source}/?$`),
    });
  }

  get(pattern, ...handlers) { this.add('GET', pattern, handlers.flat()); }
  post(pattern, ...handlers) { this.add('POST', pattern, handlers.flat()); }
  put(pattern, ...handlers) { this.add('PUT', pattern, handlers.flat()); }
  patch(pattern, ...handlers) { this.add('PATCH', pattern, handlers.flat()); }

  /** Devolve { route, params } ou { route: null, allowed } (para distinguir 404 de 405). */
  resolve(method, pathname) {
    const allowed = [];
    for (const route of this.routes) {
      const match = route.regex.exec(pathname);
      if (!match) continue;
      if (route.method !== method) {
        allowed.push(route.method);
        continue;
      }
      const params = {};
      try {
        route.keys.forEach((key, i) => { params[key] = decodeURIComponent(match[i + 1]); });
      } catch {
        throw new ValidationError('Parâmetro de rota inválido.');
      }
      return { route, params, allowed };
    }
    return { route: null, params: {}, allowed };
  }
}

module.exports = { Router };
