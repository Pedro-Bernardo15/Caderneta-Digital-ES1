import { initAppShell } from './layout.js';
import { logout, getCachedUser } from './auth.js';
import { escapeHtml, labelRole, formatDate, initials } from './utils.js';
import { icon } from './icons.js';
import { confirmModal } from './components.js';

const root = document.getElementById('perfil-root');

async function boot() {
  const user = await initAppShell({
    page: 'perfil',
    title: 'Perfil e definições',
    breadcrumbs: [{ label: 'Perfil' }],
    access: 'authenticated',
  });
  if (!user) return;

  const u = getCachedUser() || user;

  root.innerHTML = `
    <section class="card mb-2">
      <div style="display:flex;gap:1rem;align-items:center;flex-wrap:wrap">
        <span class="avatar-sm" style="width:56px;height:56px;font-size:1rem" aria-hidden="true">
          ${escapeHtml(initials(u.nome))}
        </span>
        <div>
          <h2 class="mb-1">${escapeHtml(u.nome || '—')}</h2>
          <div class="chip-list">
            <span class="chip">${escapeHtml(labelRole(u.role))}</span>
            <span class="chip">@${escapeHtml(u.username || '')}</span>
            ${u.activo === false
              ? '<span class="badge badge-danger">Inactivo</span>'
              : '<span class="badge badge-success">Activo</span>'}
          </div>
        </div>
      </div>
    </section>

    <section class="card mb-2">
      <div class="card__header"><h2>Dados da conta</h2></div>
      <dl class="detail-grid">
        <div class="detail-item"><dt>Nome</dt><dd>${escapeHtml(u.nome || '—')}</dd></div>
        <div class="detail-item"><dt>Utilizador</dt><dd>${escapeHtml(u.username || '—')}</dd></div>
        <div class="detail-item"><dt>Perfil</dt><dd>${escapeHtml(labelRole(u.role))}</dd></div>
        <div class="detail-item"><dt>Email</dt><dd>${escapeHtml(u.email || '—')}</dd></div>
        <div class="detail-item"><dt>Criado em</dt><dd>${formatDate(u.createdAt)}</dd></div>
        <div class="detail-item"><dt>Último acesso</dt><dd>${formatDate(u.lastLoginAt || u.ultimoAcesso)}</dd></div>
      </dl>
    </section>

    <section class="card">
      <div class="card__header"><h2>Sessão</h2></div>
      <p class="text-muted">A sessão é gerida por cookies seguros no servidor. Não são guardados tokens sensíveis no navegador.</p>
      <button type="button" class="btn btn-danger" id="btn-logout-perfil">
        ${icon('logout')} Terminar sessão
      </button>
    </section>
  `;

  document.getElementById('btn-logout-perfil')?.addEventListener('click', async () => {
    const ok = await confirmModal({
      title: 'Terminar sessão',
      message: 'Tem a certeza de que deseja sair da aplicação?',
      confirmText: 'Sair',
      danger: true,
    });
    if (ok) logout();
  });
}

boot();
