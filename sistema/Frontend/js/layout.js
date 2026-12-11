import { requireAuth, logout, getCachedUser } from './auth.js';
import { visibleNav, can } from './permissions.js';
import { icon } from './icons.js';
import { escapeHtml, initials, labelRole } from './utils.js';
import { http } from './api.js';
import { toast } from './components.js';

/**
 * Monta o shell da aplicação (sidebar + topbar) e valida autenticação/permissões.
 * Preserva os nós DOM existentes dentro de #app (referências dos scripts das páginas).
 * @param {{ page: string, title?: string, breadcrumbs?: Array<{label:string,href?:string}>, access?: string }} options
 */
export async function initAppShell(options = {}) {
  const { page, title = '', breadcrumbs = [], access = 'authenticated' } = options;

  const user = await requireAuth();
  if (!user) return null;

  if (access && !can(user, access)) {
    window.location.href = 'dashboard.html';
    return null;
  }

  const mount = document.getElementById('app');
  if (!mount) throw new Error('Elemento #app não encontrado.');

  const nav = visibleNav(user);

  // Preservar nós vivos (formulários, roots, listeners já ligados)
  const preserved = document.createDocumentFragment();
  while (mount.firstChild) preserved.appendChild(mount.firstChild);

  const shell = document.createElement('div');
  shell.className = 'app-shell';
  shell.innerHTML = `
    <div class="sidebar-backdrop" data-sidebar-backdrop hidden></div>
    <aside class="sidebar" id="sidebar" aria-label="Navegação principal">
      <div class="sidebar__brand">
        <span class="brand-mark">${icon('logo')}</span>
        <div class="sidebar__brand-text">
          <strong>Caderneta Digital</strong>
          <span>Gestão escolar</span>
        </div>
      </div>
      <nav class="sidebar__nav">
        ${nav.map((section) => `
          <div class="sidebar__section">${escapeHtml(section.section)}</div>
          ${section.items.map((item) => `
            <a class="nav-link ${item.id === page ? 'is-active' : ''}"
               href="${escapeHtml(item.href)}"
               ${item.id === page ? 'aria-current="page"' : ''}>
              ${icon(item.icon)}
              <span class="nav-link__label">${escapeHtml(item.label)}</span>
            </a>
          `).join('')}
        `).join('')}
      </nav>
      <div class="sidebar__footer">
        <button type="button" class="nav-link" id="btn-logout">
          ${icon('logout')}
          <span class="nav-link__label">Terminar sessão</span>
        </button>
      </div>
    </aside>
    <div class="app-main">
      <header class="topbar">
        <button type="button" class="topbar__toggle" id="btn-sidebar" aria-label="Abrir ou fechar menu">
          ${icon('menu')}
        </button>
        <nav class="topbar__breadcrumbs" aria-label="Breadcrumb">
          <a href="dashboard.html">Início</a>
          ${breadcrumbs.map((b, i) => {
            const isLast = i === breadcrumbs.length - 1;
            if (isLast || !b.href) {
              return `<span aria-hidden="true">/</span><span class="current">${escapeHtml(b.label)}</span>`;
            }
            return `<span aria-hidden="true">/</span><a href="${escapeHtml(b.href)}">${escapeHtml(b.label)}</a>`;
          }).join('')}
        </nav>
        <div class="topbar__actions">
          <a class="notif-btn" href="notificacoes.html" aria-label="Notificações" id="notif-link">
            ${icon('bell')}
            <span class="notif-btn__badge hidden" id="notif-badge">0</span>
          </a>
          <a class="user-menu" href="perfil.html" title="Perfil">
            <span class="user-avatar" aria-hidden="true">${escapeHtml(initials(user.nome))}</span>
            <span class="user-menu__meta">
              <strong>${escapeHtml(user.nome)}</strong>
              <span>${escapeHtml(labelRole(user.role))}</span>
            </span>
          </a>
        </div>
      </header>
      <main class="page-content">
        <div class="page-content-inner" id="app"></div>
      </main>
    </div>
  `;

  const newApp = shell.querySelector('#app');
  if (title) {
    const header = document.createElement('div');
    header.className = 'page-header';
    header.id = 'page-header';
    header.innerHTML = `
      <div class="page-header__title">
        <h1>${escapeHtml(title)}</h1>
      </div>
      <div class="page-header__actions" id="page-actions"></div>
    `;
    newApp.appendChild(header);
  }
  newApp.appendChild(preserved);

  mount.replaceWith(shell);

  wireShell();
  loadNotificationBadge();
  return user;
}

function wireShell() {
  const btn = document.getElementById('btn-sidebar');
  const backdrop = document.querySelector('[data-sidebar-backdrop]');

  const isMobile = () => window.matchMedia('(max-width: 900px)').matches;

  btn?.addEventListener('click', () => {
    if (isMobile()) {
      document.body.classList.toggle('sidebar-open-mobile');
      if (document.body.classList.contains('sidebar-open-mobile')) {
        backdrop?.removeAttribute('hidden');
      } else {
        backdrop?.setAttribute('hidden', '');
      }
    } else {
      document.body.classList.toggle('sidebar-collapsed');
      localStorage.setItem('cd_sidebar_collapsed', document.body.classList.contains('sidebar-collapsed') ? '1' : '0');
    }
  });

  backdrop?.addEventListener('click', () => {
    document.body.classList.remove('sidebar-open-mobile');
    backdrop.setAttribute('hidden', '');
  });

  if (localStorage.getItem('cd_sidebar_collapsed') === '1' && !isMobile()) {
    document.body.classList.add('sidebar-collapsed');
  }

  document.getElementById('btn-logout')?.addEventListener('click', () => logout());
}

async function loadNotificationBadge() {
  try {
    const res = await http.get('/api/notifications?lida=false&limit=1');
    const count = res.meta?.naoLidas ?? 0;
    const badge = document.getElementById('notif-badge');
    if (!badge) return;
    const link = document.getElementById('notif-link');
    if (count > 0) {
      const display = count > 99 ? '99+' : String(count);
      badge.textContent = display;
      badge.classList.remove('hidden');
      // O nome acessível tem de conter o texto visível do badge (WCAG 2.5.3).
      link?.setAttribute('aria-label', `Notificações (${display} não lidas)`);
    } else {
      badge.classList.add('hidden');
      link?.setAttribute('aria-label', 'Notificações');
    }
  } catch {
    // silencioso — badge é auxiliar
  }
}

export function setPageActions(html) {
  const el = document.getElementById('page-actions');
  if (el) el.innerHTML = html;
}

export function setPageDescription(text) {
  const titleEl = document.querySelector('.page-header__title');
  if (!titleEl) return;
  let p = titleEl.querySelector('p');
  if (!p) {
    p = document.createElement('p');
    titleEl.appendChild(p);
  }
  p.textContent = text;
}

/** Helper para páginas que só precisam do utilizador já autenticado. */
export function currentUser() {
  return getCachedUser();
}

export function showApiError(err, fallback = 'Operação falhou.') {
  toast(err?.message || fallback, { type: 'error' });
}
