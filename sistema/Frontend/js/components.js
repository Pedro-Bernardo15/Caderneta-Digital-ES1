import { icon } from './icons.js';
import { escapeHtml, initials } from './utils.js';

function ensureToastStack() {
  let stack = document.querySelector('.toast-stack');
  if (!stack) {
    stack = document.createElement('div');
    stack.className = 'toast-stack';
    stack.setAttribute('aria-live', 'polite');
    document.body.appendChild(stack);
  }
  return stack;
}

export function toast(message, { type = 'info', title } = {}) {
  const stack = ensureToastStack();
  const titles = { success: 'Sucesso', error: 'Erro', warning: 'Atenção', info: 'Informação' };
  const el = document.createElement('div');
  el.className = `toast toast--${type}`;
  el.setAttribute('role', type === 'error' ? 'alert' : 'status');
  el.innerHTML = `
    <div class="toast__body">
      <strong>${escapeHtml(title || titles[type] || 'Informação')}</strong>
      <p>${escapeHtml(message)}</p>
    </div>
    <button type="button" class="toast__close" aria-label="Fechar">${icon('close')}</button>
  `;
  const close = () => el.remove();
  el.querySelector('.toast__close').addEventListener('click', close);
  stack.appendChild(el);
  setTimeout(close, 5200);
}

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Mantém o foco dentro do diálogo e restaura-o ao elemento que o abriu.
 * @param {HTMLElement} container
 * @param {() => void} onEscape
 */
function createFocusTrap(container, onEscape) {
  const previous = document.activeElement;
  const focusable = () => Array.from(container.querySelectorAll(FOCUSABLE))
    .filter((el) => !el.hasAttribute('hidden') && (el.offsetWidth || el.offsetHeight || el.getClientRects().length));

  const onKey = (event) => {
    if (event.key === 'Escape') {
      onEscape();
      return;
    }
    if (event.key !== 'Tab') return;
    const items = focusable();
    if (!items.length) {
      event.preventDefault();
      return;
    }
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return {
    onKey,
    focusFirst(preferred) {
      const target = (preferred && container.querySelector(preferred)) || focusable()[0] || container;
      if (target === container) container.tabIndex = -1;
      target.focus();
    },
    restore() {
      if (previous instanceof HTMLElement) previous.focus();
    },
  };
}

export function confirmModal({
  title = 'Confirmar',
  message = 'Deseja continuar?',
  confirmText = 'Confirmar',
  cancelText = 'Cancelar',
  danger = false,
} = {}) {
  return new Promise((resolve) => {
    const backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.innerHTML = `
      <div class="modal">
        <div class="modal__header">
          <h2>${escapeHtml(title)}</h2>
          <button type="button" class="btn btn-icon btn-ghost" data-cancel aria-label="Fechar">${icon('close')}</button>
        </div>
        <p class="text-muted mb-0">${escapeHtml(message)}</p>
        <div class="modal__footer">
          <button type="button" class="btn btn-secondary" data-cancel>${escapeHtml(cancelText)}</button>
          <button type="button" class="btn ${danger ? 'btn-danger' : 'btn-primary'}" data-confirm>${escapeHtml(confirmText)}</button>
        </div>
      </div>
    `;

    const finish = (value) => {
      backdrop.remove();
      document.removeEventListener('keydown', trap.onKey);
      trap.restore();
      resolve(value);
    };
    const trap = createFocusTrap(backdrop, () => finish(false));

    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) finish(false);
    });
    backdrop.querySelectorAll('[data-cancel]').forEach((btn) => btn.addEventListener('click', () => finish(false)));
    backdrop.querySelector('[data-confirm]').addEventListener('click', () => finish(true));
    document.addEventListener('keydown', trap.onKey);
    document.body.appendChild(backdrop);
    // Focar a acção menos destrutiva; o Tab fica contido no diálogo.
    trap.focusFirst('[data-cancel]');
  });
}

export function openModal({ title, contentHtml, footerHtml = '', size = '' }) {
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');
  backdrop.innerHTML = `
    <div class="modal ${size === 'lg' ? 'modal--lg' : ''}">
      <div class="modal__header">
        <h2>${escapeHtml(title)}</h2>
        <button type="button" class="btn btn-icon btn-ghost" data-close aria-label="Fechar">${icon('close')}</button>
      </div>
      <div class="modal__body">${contentHtml}</div>
      ${footerHtml ? `<div class="modal__footer">${footerHtml}</div>` : ''}
    </div>
  `;

  const close = () => {
    backdrop.remove();
    document.removeEventListener('keydown', trap.onKey);
    trap.restore();
  };
  const trap = createFocusTrap(backdrop, close);

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) close();
  });
  backdrop.querySelector('[data-close]')?.addEventListener('click', close);
  document.addEventListener('keydown', trap.onKey);
  document.body.appendChild(backdrop);
  // Foco inicial no primeiro campo do formulário; cai para o botão Fechar.
  trap.focusFirst('input:not([type="hidden"]), select, textarea');

  return { el: backdrop, close, body: backdrop.querySelector('.modal__body') };
}

export function loadingHtml(message = 'A carregar…') {
  return `
    <div class="loading-state" role="status">
      <div class="spinner" aria-hidden="true"></div>
      <p>${escapeHtml(message)}</p>
    </div>
  `;
}

export function emptyHtml(title = 'Sem resultados', message = 'Não existem registos para mostrar.') {
  return `
    <div class="empty-state">
      ${icon('empty')}
      <h2>${escapeHtml(title)}</h2>
      <p>${escapeHtml(message)}</p>
    </div>
  `;
}

export function errorHtml(message = 'Ocorreu um erro.', retryId = null) {
  return `
    <div class="error-state">
      <h2>Não foi possível carregar</h2>
      <p>${escapeHtml(message)}</p>
      ${retryId ? `<button type="button" class="btn btn-secondary" id="${escapeHtml(retryId)}">Tentar novamente</button>` : ''}
    </div>
  `;
}

export function clearFieldErrors(form) {
  form.querySelectorAll('.field').forEach((field) => {
    field.classList.remove('has-error');
    const err = field.querySelector('.error-msg');
    if (err) err.textContent = '';
  });
}

export function applyFieldErrors(form, errors = []) {
  clearFieldErrors(form);
  errors.forEach((e) => {
    const fieldName = e.field || e.path;
    if (!fieldName) return;
    const input = form.querySelector(`[name="${fieldName}"]`);
    const field = input?.closest('.field');
    if (!field) return;
    field.classList.add('has-error');
    const err = field.querySelector('.error-msg');
    if (err) err.textContent = e.message || 'Valor inválido.';
  });
}

export function setButtonLoading(btn, loading, loadingText = 'A processar…') {
  if (!btn) return;
  if (loading) {
    btn.dataset.originalText = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = `<span class="spinner" style="width:16px;height:16px;margin:0;border-width:2px"></span> ${escapeHtml(loadingText)}`;
  } else {
    btn.disabled = false;
    btn.innerHTML = btn.dataset.originalText || btn.innerHTML;
  }
}

export function renderPagination(meta, { onPage } = {}) {
  if (!meta || !meta.totalPages || meta.totalPages <= 1) {
    return meta?.total != null
      ? `<div class="pagination"><span>${meta.total} registo(s)</span></div>`
      : '';
  }
  const page = meta.page || 1;
  const totalPages = meta.totalPages;
  return `
    <div class="pagination">
      <span>Página ${page} de ${totalPages} · ${meta.total} registo(s)</span>
      <div class="pagination__controls">
        <button type="button" class="btn btn-secondary btn-sm" data-page="${page - 1}" ${page <= 1 ? 'disabled' : ''}>Anterior</button>
        <button type="button" class="btn btn-secondary btn-sm" data-page="${page + 1}" ${page >= totalPages ? 'disabled' : ''}>Seguinte</button>
      </div>
    </div>
  `;
}

export function bindPagination(container, onPage) {
  container.querySelectorAll('[data-page]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const page = Number(btn.dataset.page);
      if (page >= 1) onPage(page);
    });
  });
}

export function personCell(name, subtitle = '') {
  return `
    <div class="person-cell">
      <span class="avatar-sm" aria-hidden="true">${escapeHtml(initials(name))}</span>
      <div class="person-cell__meta">
        <strong>${escapeHtml(name || '—')}</strong>
        ${subtitle ? `<span>${escapeHtml(subtitle)}</span>` : ''}
      </div>
    </div>
  `;
}
