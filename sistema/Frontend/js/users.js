import { initAppShell, setPageActions, showApiError, currentUser } from './layout.js';
import { http } from './api.js';
import {
  loadingHtml, emptyHtml, openModal, toast, applyFieldErrors, clearFieldErrors,
  setButtonLoading, renderPagination, bindPagination, confirmModal,
} from './components.js';
import { escapeHtml, qs, labelRole, formatDate } from './utils.js';
import { PAGE_SIZE, ROLE_LABELS } from './config.js';
import { icon } from './icons.js';

const root = document.getElementById('utilizadores-root');
let page = 1;

async function boot() {
  await initAppShell({
    page: 'utilizadores',
    title: 'Gestão de utilizadores',
    breadcrumbs: [{ label: 'Utilizadores' }],
    access: 'coordinatorOnly',
  });

  setPageActions(`<button type="button" class="btn btn-primary" id="btn-new">${icon('plus')} Nova conta</button>`);
  document.getElementById('btn-new')?.addEventListener('click', () => openForm());

  root.innerHTML = `
    <div class="filters">
      <div class="field">
        <label for="search">Pesquisar</label>
        <input id="search" type="search" />
      </div>
      <div class="field">
        <label for="role">Perfil</label>
        <select id="role">
          <option value="">Todos</option>
          ${Object.entries(ROLE_LABELS).map(([k, v]) => `<option value="${k}">${escapeHtml(v)}</option>`).join('')}
        </select>
      </div>
      <div class="field">
        <label for="activo">Estado</label>
        <select id="activo">
          <option value="">Todos</option>
          <option value="true">Activos</option>
          <option value="false">Inactivos</option>
        </select>
      </div>
      <div class="field-actions">
        <button type="button" class="btn btn-primary" id="btn-search">Filtrar</button>
      </div>
    </div>
    <div id="list">${loadingHtml()}</div>
  `;
  document.getElementById('btn-search')?.addEventListener('click', () => { page = 1; load(); });
  await load();
}

async function load() {
  const list = document.getElementById('list');
  list.innerHTML = loadingHtml();
  try {
    const activo = document.getElementById('activo')?.value;
    const res = await http.get(`/api/users${qs({
      search: document.getElementById('search')?.value.trim(),
      role: document.getElementById('role')?.value,
      activo: activo === '' ? undefined : activo,
      page,
      limit: PAGE_SIZE,
    })}`);
    const rows = res.data || [];
    if (!rows.length) {
      list.innerHTML = emptyHtml('Sem utilizadores');
      return;
    }
    list.innerHTML = `
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Nome</th><th>Utilizador</th><th>Perfil</th><th>Estado</th><th>Criado</th><th><span class="sr-only">Acções</span></th></tr></thead>
          <tbody>
            ${rows.map((u) => `
              <tr>
                <td><strong>${escapeHtml(u.nome)}</strong></td>
                <td>${escapeHtml(u.username)}</td>
                <td>${escapeHtml(labelRole(u.role))}</td>
                <td>${u.activo ? '<span class="badge badge-success">Activo</span>' : '<span class="badge badge-neutral">Inactivo</span>'}</td>
                <td>${formatDate(u.createdAt)}</td>
                <td><button type="button" class="btn btn-ghost btn-sm" data-edit="${escapeHtml(u.id)}">Editar</button></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
      <div id="pag">${renderPagination(res.meta)}</div>
    `;
    bindPagination(document.getElementById('pag'), (p) => { page = p; load(); });
    list.querySelectorAll('[data-edit]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        try {
          const res = await http.get(`/api/users/${btn.dataset.edit}`);
          openForm(res.data);
        } catch (err) {
          showApiError(err);
        }
      });
    });
  } catch (err) {
    showApiError(err);
    list.innerHTML = emptyHtml('Erro', err.message);
  }
}

function openForm(user = null) {
  const isEdit = Boolean(user);
  // Um Coordenador não deve poder retirar-se a si próprio o acesso à gestão
  // de contas (desactivar-se ou mudar o próprio perfil).
  const isSelf = isEdit && user.id === currentUser()?.id;
  const modal = openModal({
    title: isEdit ? 'Editar utilizador' : 'Nova conta',
    contentHtml: `
      <form id="form-u">
        ${isSelf ? `
          <div class="alert alert-info mb-2">
            Está a editar a sua própria conta. Por segurança, não pode desactivá-la nem alterar o seu perfil.
            Essas alterações têm de ser feitas por outro Coordenador de Turno.
          </div>
        ` : ''}
        <div class="field mb-2"><label>Nome</label><input name="nome" required value="${escapeHtml(user?.nome || '')}" /><span class="error-msg"></span></div>
        <div class="field mb-2"><label>Nome de utilizador</label><input name="username" required value="${escapeHtml(user?.username || '')}" /><span class="error-msg"></span></div>
        <div class="field mb-2">
          <label>Perfil</label>
          <select name="role" required ${isSelf ? 'disabled' : ''}>
            ${Object.entries(ROLE_LABELS).map(([k, v]) => `
              <option value="${k}" ${user?.role === k ? 'selected' : ''}>${escapeHtml(v)}</option>
            `).join('')}
          </select>
          ${isSelf ? '<span class="hint">O seu perfil não pode ser alterado por si.</span>' : ''}
          <span class="error-msg"></span>
        </div>
        <div class="field mb-2">
          <label>Palavra-passe ${isEdit ? '(deixe em branco para manter)' : ''}</label>
          <input name="password" type="password" ${isEdit ? '' : 'required'} autocomplete="new-password" />
          <span class="hint">Mínimo 8 caracteres, com letras e dígitos.</span>
          <span class="error-msg"></span>
        </div>
        ${isEdit ? `
          <div class="field switch-row">
            <label for="activo">Conta activa</label>
            <input id="activo" name="activo" type="checkbox" ${user.activo ? 'checked' : ''} ${isSelf ? 'disabled' : ''} />
          </div>
          ${isSelf ? '<span class="hint">A sua própria conta tem de permanecer activa.</span>' : ''}
        ` : ''}
      </form>
    `,
    footerHtml: `<button type="button" class="btn btn-secondary" data-close-modal>Cancelar</button>
      <button type="button" class="btn btn-primary" id="save">Guardar</button>`,
  });

  modal.el.querySelector('[data-close-modal]')?.addEventListener('click', modal.close);
  modal.el.querySelector('#save')?.addEventListener('click', async () => {
    const form = modal.el.querySelector('#form-u');
    const btn = modal.el.querySelector('#save');
    clearFieldErrors(form);
    const body = {
      nome: form.nome.value.trim(),
      username: form.username.value.trim(),
      role: form.role.value,
    };
    if (form.password.value) body.password = form.password.value;
    if (isEdit) body.activo = form.activo?.checked ?? true;

    if (isEdit && body.activo === false) {
      const ok = await confirmModal({
        title: 'Desactivar conta',
        message: 'Desactivar esta conta irá terminar as sessões activas do utilizador. Continuar?',
        danger: true,
        confirmText: 'Desactivar',
      });
      if (!ok) return;
    }

    setButtonLoading(btn, true, 'A guardar…');
    try {
      if (isEdit) await http.put(`/api/users/${user.id}`, body);
      else await http.post('/api/users', body);
      toast(isEdit ? 'Utilizador actualizado.' : 'Conta criada.', { type: 'success' });
      modal.close();
      await load();
    } catch (err) {
      showApiError(err);
      if (err.errors) applyFieldErrors(form, err.errors);
    } finally {
      setButtonLoading(btn, false);
    }
  });
}

boot();
