import { initAppShell, setPageActions, showApiError, currentUser } from './layout.js';
import { http } from './api.js';
import { can } from './permissions.js';
import {
  loadingHtml, emptyHtml, toast, renderPagination, bindPagination,
} from './components.js';
import { escapeHtml, qs, formatDateTime } from './utils.js';
import { PAGE_SIZE } from './config.js';

const root = document.getElementById('notificacoes-root');
let page = 1;

async function boot() {
  const user = await initAppShell({
    page: 'notificacoes',
    title: 'Notificações',
    breadcrumbs: [{ label: 'Notificações' }],
    access: 'authenticated',
  });
  if (!user) return;

  if (can(user, 'coordinatorOnly')) {
    setPageActions(`<button type="button" class="btn btn-secondary" id="btn-check">Verificar prazos agora</button>`);
    document.getElementById('btn-check')?.addEventListener('click', async () => {
      try {
        const res = await http.post('/api/notifications/check', {});
        toast(`Verificação concluída: ${res.data?.lembretesCriados || 0} lembretes, ${res.data?.vencidasCriadas || 0} vencidas.`, { type: 'success' });
        await load();
      } catch (err) {
        showApiError(err);
      }
    });
  }

  root.innerHTML = `
    <div class="filters">
      <div class="field">
        <label for="lida">Estado</label>
        <select id="lida">
          <option value="">Todas</option>
          <option value="false" selected>Não lidas</option>
          <option value="true">Lidas</option>
        </select>
      </div>
      <div class="field">
        <label for="tipo">Tipo</label>
        <select id="tipo">
          <option value="">Todos</option>
          <option value="lembrete">Lembrete</option>
          <option value="vencida">Vencida</option>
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
    const lida = document.getElementById('lida')?.value;
    const res = await http.get(`/api/notifications${qs({
      lida: lida === '' ? undefined : lida,
      tipo: document.getElementById('tipo')?.value,
      page,
      limit: PAGE_SIZE,
    })}`);
    const rows = res.data || [];
    const naoLidas = res.meta?.naoLidas ?? 0;

    if (!rows.length) {
      list.innerHTML = emptyHtml('Sem notificações', naoLidas ? 'Ajuste os filtros.' : 'Não há notificações neste momento.');
      return;
    }

    list.innerHTML = `
      <p class="text-muted mb-2">${naoLidas} não lida(s)</p>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Mensagem</th><th>Tipo</th><th>Data</th><th>Estado</th><th><span class="sr-only">Acções</span></th></tr></thead>
          <tbody>
            ${rows.map((n) => `
              <tr style="${n.lida ? '' : 'font-weight:600'}">
                <td>${escapeHtml(n.mensagem || n.message || '—')}</td>
                <td><span class="badge ${n.tipo === 'vencida' ? 'badge-danger' : 'badge-warning'}">${escapeHtml(n.tipo || '—')}</span></td>
                <td>${formatDateTime(n.createdAt || n.data)}</td>
                <td>${n.lida ? '<span class="badge badge-neutral">Lida</span>' : '<span class="badge badge-info">Não lida</span>'}</td>
                <td>
                  ${!n.lida ? `<button type="button" class="btn btn-ghost btn-sm" data-read="${escapeHtml(n.id)}">Marcar como lida</button>` : ''}
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
      <div id="pag">${renderPagination(res.meta)}</div>
    `;
    bindPagination(document.getElementById('pag'), (p) => { page = p; load(); });
    list.querySelectorAll('[data-read]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        try {
          await http.patch(`/api/notifications/${btn.dataset.read}/read`, {});
          toast('Notificação marcada como lida.', { type: 'success' });
          await load();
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

boot();
