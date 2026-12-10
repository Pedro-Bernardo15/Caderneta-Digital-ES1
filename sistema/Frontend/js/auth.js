import { http } from './api.js';
import { pagesHref } from './utils.js';

const USER_KEY = 'cd_user';

/** Cache em memória + sessionStorage (apenas dados públicos do utilizador, sem tokens). */
let currentUser = null;

export function getCachedUser() {
  if (currentUser) return currentUser;
  try {
    const raw = sessionStorage.getItem(USER_KEY);
    if (raw) currentUser = JSON.parse(raw);
  } catch {
    currentUser = null;
  }
  return currentUser;
}

export function setCachedUser(user) {
  currentUser = user;
  if (user) sessionStorage.setItem(USER_KEY, JSON.stringify(user));
  else sessionStorage.removeItem(USER_KEY);
}

export async function login(username, password) {
  const res = await http.post('/api/auth/login', { username, password });
  const user = res.data?.user || res.data;
  setCachedUser(user);
  return user;
}

export async function logout() {
  try {
    await http.post('/api/auth/logout', {});
  } catch {
    // logout é idempotente
  }
  setCachedUser(null);
  window.location.href = pagesHref('index.html');
}

export async function fetchMe() {
  const res = await http.get('/api/auth/me');
  const user = res.data?.user || res.data;
  setCachedUser(user);
  return user;
}

/**
 * Garante sessão válida nas páginas protegidas.
 * Redirecciona para login se não autenticado.
 */
export async function requireAuth() {
  try {
    return await fetchMe();
  } catch {
    setCachedUser(null);
    window.location.href = pagesHref('index.html');
    return null;
  }
}

/** Se já autenticado, evita ficar na página de login. */
export async function redirectIfAuthenticated() {
  try {
    await fetchMe();
    window.location.href = pagesHref('dashboard.html');
  } catch {
    setCachedUser(null);
  }
}
