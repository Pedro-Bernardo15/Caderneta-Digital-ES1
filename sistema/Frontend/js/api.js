import { API_BASE } from './config.js';
import { pagesHref } from './utils.js';

export class ApiError extends Error {
  constructor(message, { status = 0, errors = [], payload = null } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.errors = errors;
    this.payload = payload;
  }
}

/**
 * Cliente HTTP central. Usa cookies de sessão (credentials: include).
 * Não guarda tokens no LocalStorage.
 */
export async function api(path, options = {}) {
  const {
    method = 'GET',
    body,
    headers = {},
    signal,
  } = options;

  const url = path.startsWith('http') ? path : `${API_BASE}${path}`;

  const init = {
    method,
    credentials: 'include',
    headers: { ...headers },
    signal,
  };

  if (body !== undefined) {
    init.headers['Content-Type'] = 'application/json';
    init.body = JSON.stringify(body);
  }

  let response;
  try {
    response = await fetch(url, init);
  } catch (err) {
    throw new ApiError(
      'Não foi possível ligar ao servidor. Verifique se o backend está em execução e a URL da API.',
      { status: 0 },
    );
  }

  let payload = null;
  const text = await response.text();
  if (text) {
    try {
      payload = JSON.parse(text);
    } catch {
      payload = { success: false, message: text };
    }
  }

  if (response.status === 401) {
    const isAuthRoute = path.includes('/api/auth/login') || path.includes('/api/auth/me');
    if (!isAuthRoute || path.includes('/api/auth/me')) {
      // Sessão expirada — limpar estado e redireccionar
      sessionStorage.removeItem('cd_user');
      if (!window.location.pathname.endsWith('index.html') && !window.location.pathname.endsWith('/Frontend/') && !window.location.pathname.endsWith('/Frontend')) {
        window.location.href = pagesHref('index.html');
      }
    }
    throw new ApiError(payload?.message || 'Sessão expirada. Inicie sessão novamente.', {
      status: 401,
      errors: payload?.errors || [],
      payload,
    });
  }

  if (!response.ok || payload?.success === false) {
    throw new ApiError(payload?.message || `Erro HTTP ${response.status}`, {
      status: response.status,
      errors: payload?.errors || [],
      payload,
    });
  }

  return payload;
}

export const http = {
  get: (path, opts) => api(path, { ...opts, method: 'GET' }),
  post: (path, body, opts) => api(path, { ...opts, method: 'POST', body }),
  put: (path, body, opts) => api(path, { ...opts, method: 'PUT', body }),
  patch: (path, body, opts) => api(path, { ...opts, method: 'PATCH', body }),
};
