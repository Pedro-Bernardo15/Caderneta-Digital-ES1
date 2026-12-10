import { GRAVIDADE_LABELS, ROLE_LABELS, GENERO_LABELS, ESTADO_ALUNO_LABELS, SITUACAO_LABELS } from './config.js';

export function $(sel, root = document) {
  return root.querySelector(sel);
}

export function $$(sel, root = document) {
  return Array.from(root.querySelectorAll(sel));
}

export function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function initials(name = '') {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function formatDate(value) {
  if (!value) return '—';
  const s = String(value).slice(0, 10);
  const [y, m, d] = s.split('-');
  if (!y || !m || !d) return escapeHtml(value);
  return `${d}/${m}/${y}`;
}

export function formatDateTime(value) {
  if (!value) return '—';
  const str = String(value);
  if (str.includes('T')) {
    const [date, time] = str.split('T');
    return `${formatDate(date)} ${time.slice(0, 5)}`;
  }
  return formatDate(str);
}

export function todayISO() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function qs(params = {}) {
  const sp = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v === undefined || v === null || v === '') return;
    sp.set(k, String(v));
  });
  const q = sp.toString();
  return q ? `?${q}` : '';
}

export function getQueryParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

export function labelGravidade(v) {
  return GRAVIDADE_LABELS[v] || v || '—';
}

export function labelRole(v) {
  return ROLE_LABELS[v] || v || '—';
}

export function labelGenero(v) {
  return GENERO_LABELS[v] || v || '—';
}

export function labelEstadoAluno(v) {
  return ESTADO_ALUNO_LABELS[v] || v || '—';
}

export function labelSituacao(v) {
  return SITUACAO_LABELS[v] || v || '—';
}

export function badgeGravidade(v) {
  const cls = ['leve', 'media', 'grave', 'muito_grave'].includes(v) ? v : 'neutral';
  return `<span class="badge badge-${cls}">${escapeHtml(labelGravidade(v))}</span>`;
}

export function badgeEstadoAluno(v) {
  const map = { activo: 'success', inactivo: 'neutral', transferido: 'warning' };
  return `<span class="badge badge-${map[v] || 'neutral'}">${escapeHtml(labelEstadoAluno(v))}</span>`;
}

export function badgeMedida(medida) {
  if (medida?.estado === 'Cumprida' || medida?.situacao === 'cumprida') {
    return `<span class="badge badge-success">Cumprida</span>`;
  }
  if (medida?.situacao === 'vencida') {
    return `<span class="badge badge-danger">Prazo vencido</span>`;
  }
  if (medida?.situacao === 'proxima_do_prazo') {
    return `<span class="badge badge-warning">Prazo próximo</span>`;
  }
  return `<span class="badge badge-info">Por cumprir</span>`;
}

export function debounce(fn, ms = 300) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), ms);
  };
}

export function pagesHref(file) {
  const path = window.location.pathname.replace(/\\/g, '/');
  const inPages = path.includes('/pages/');
  if (file === 'index.html' || file === '/' || file === '') {
    return inPages ? '../index.html' : 'index.html';
  }
  return inPages ? file : `pages/${file}`;
}

export function assetHref(file) {
  const path = window.location.pathname.replace(/\\/g, '/');
  const inPages = path.includes('/pages/');
  return inPages ? `../${file}` : file;
}
