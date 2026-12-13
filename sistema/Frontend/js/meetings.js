import { initAppShell, setPageActions, showApiError } from './layout.js';
import { http } from './api.js';
import { canManageGuardians } from './permissions.js';
import {
  loadingHtml, emptyHtml, openModal, toast, applyFieldErrors, clearFieldErrors,
  setButtonLoading, renderPagination, bindPagination,
} from './components.js';
import { escapeHtml, qs, formatDateTime, todayISO, debounce } from './utils.js';
import { PAGE_SIZE } from './config.js';
import { icon } from './icons.js';

const root = document.getElementById('reunioes-root');
let page = 1;
const selectedStudents = new Map();

async function boot() {
  const user = await initAppShell({
    page: 'reunioes',
    title: 'Reuniões',
    breadcrumbs: [{ label: 'Reuniões' }],
    access: 'followUp',
  });
  if (!user) return;

  if (canManageGuardians(user)) {
    setPageActions(`<button type="button" class="btn btn-primary" id="btn-new">${icon('plus')} Agendar reunião</button>`);
    document.getElementById('btn-new')?.addEventListener('click', openCreate);
  }

  root.innerHTML = `
    <div class="filters">
      <div class="field">
        <label for="estado">Estado</label>
        <select id="estado">
          <option value="">Todos</option>
          <option value="Agendada">Agendada</option>
          <option value="Realizada">Realizada</option>
          <option value="Cancelada">Cancelada</option>
        </select>
      </div>
      <div class="field">
        <label for="de">De</label>
        <input id="de" type="date" />
      </div>
      <div class="field">
        <label for="ate">Até</label>
        <input id="ate" type="date" />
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
    const res = await http.get(`/api/meetings${qs({
      estado: document.getElementById('estado')?.value,
      de: document.getElementById('de')?.value,
      ate: document.getElementById('ate')?.value,
      page,
      limit: PAGE_SIZE,
    })}`);
    const rows = res.data || [];
    if (!rows.length) {
      list.innerHTML = emptyHtml('Sem reuniões');
      return;
    }
    list.innerHTML = `
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Data</th><th>Objectivo</th><th>Alunos</th><th>Estado</th></tr></thead>
          <tbody>
            ${rows.map((m) => `
              <tr>
                <td>${formatDateTime(m.data)}</td>
                <td>${escapeHtml(m.objectivo)}</td>
                <td>${(m.alunos || []).map((a) => escapeHtml(a.nome || a)).join(', ') || '—'}</td>
                <td><span class="badge badge-info">${escapeHtml(m.estado)}</span></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
      <div id="pag">${renderPagination(res.meta)}</div>
    `;
    bindPagination(document.getElementById('pag'), (p) => { page = p; load(); });
  } catch (err) {
    showApiError(err);
    list.innerHTML = emptyHtml('Erro', err.message);
  }
}

function openCreate() {
  selectedStudents.clear();
  const modal = openModal({
    title: 'Agendar reunião',
    size: 'lg',
    contentHtml: `
      <form id="form-m">
        <div class="field mb-2">
          <label>Data e hora</label>
          <input name="data" type="datetime-local" value="${todayISO()}T10:00" required />
          <span class="error-msg"></span>
        </div>
        <div class="field mb-2">
          <label>Objectivo</label>
          <textarea name="objectivo" required></textarea>
          <span class="error-msg"></span>
        </div>
        <div class="field mb-2">
          <label>Pesquisar alunos</label>
          <input id="st-search" type="search" />
          <div id="st-results" class="search-results hidden"></div>
          <div id="st-selected" class="mt-1"></div>
          <span class="error-msg"></span>
        </div>
        <div class="field mb-2">
          <label>Participantes</label>
          <input name="participantes" placeholder="Nomes separados por vírgula" />
        </div>
        <div class="field">
          <label>Observações</label>
          <textarea name="observacoes"></textarea>
        </div>
      </form>
    `,
    footerHtml: `<button type="button" class="btn btn-secondary" data-close-modal>Cancelar</button>
      <button type="button" class="btn btn-primary" id="save">Guardar</button>`,
  });

  const results = modal.el.querySelector('#st-results');
  const selectedEl = modal.el.querySelector('#st-selected');
  const renderSelected = () => {
    selectedEl.innerHTML = selectedStudents.size
      ? `<div class="chip-list">${[...selectedStudents.values()].map((s) => `
          <span class="chip">${escapeHtml(s.nome)}
            <button type="button" data-rm="${escapeHtml(s.id)}">${icon('close')}</button>
          </span>`).join('')}</div>`
      : '<p class="text-muted">Nenhum aluno seleccionado.</p>';
    selectedEl.querySelectorAll('[data-rm]').forEach((b) => b.addEventListener('click', () => {
      selectedStudents.delete(b.dataset.rm);
      renderSelected();
    }));
  };
  renderSelected();

  modal.el.querySelector('#st-search')?.addEventListener('input', debounce(async (e) => {
    const q = e.target.value.trim();
    if (q.length < 2) { results.classList.add('hidden'); return; }
    try {
      const res = await http.get(`/api/students?search=${encodeURIComponent(q)}&limit=6`);
      const rows = (res.data || []).filter((s) => !selectedStudents.has(s.id));
      results.innerHTML = rows.map((s) => `
        <button type="button" data-id="${escapeHtml(s.id)}">${escapeHtml(s.nome)}</button>
      `).join('') || '<button type="button" disabled>Sem resultados</button>';
      results.classList.remove('hidden');
      results.querySelectorAll('button[data-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const s = rows.find((r) => r.id === btn.dataset.id);
          if (s) selectedStudents.set(s.id, s);
          renderSelected();
          results.classList.add('hidden');
          e.target.value = '';
        });
      });
    } catch (err) {
      showApiError(err);
    }
  }, 280));

  modal.el.querySelector('[data-close-modal]')?.addEventListener('click', modal.close);
  modal.el.querySelector('#save')?.addEventListener('click', async () => {
    const form = modal.el.querySelector('#form-m');
    const btn = modal.el.querySelector('#save');
    clearFieldErrors(form);
    if (!selectedStudents.size) {
      toast('Seleccione pelo menos um aluno.', { type: 'error' });
      return;
    }
    setButtonLoading(btn, true, 'A guardar…');
    try {
      let data = form.data.value;
      if (data?.includes('T')) data = data.slice(0, 16);
      const participantes = form.participantes.value.trim()
        ? form.participantes.value.split(',').map((s) => s.trim()).filter(Boolean)
        : undefined;
      await http.post('/api/meetings', {
        data,
        objectivo: form.objectivo.value.trim(),
        alunoIds: [...selectedStudents.keys()],
        participantes,
        observacoes: form.observacoes.value.trim() || undefined,
      });
      toast('Reunião agendada.', { type: 'success' });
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
