import { initAppShell, setPageActions, showApiError, currentUser } from './layout.js';
import { http } from './api.js';
import { canWrite } from './permissions.js';
import {
  loadingHtml, emptyHtml, openModal, toast, confirmModal, applyFieldErrors,
  clearFieldErrors, setButtonLoading, renderPagination, bindPagination,
} from './components.js';
import {
  escapeHtml, qs, formatDate, badgeMedida, getQueryParam,
} from './utils.js';
import { PAGE_SIZE } from './config.js';
import { icon } from './icons.js';

const root = document.getElementById('medidas-root');
let state = { page: 1, turmas: [], occurrences: [] };

async function boot() {
  const user = await initAppShell({
    page: 'medidas',
    title: 'Medidas disciplinares',
    breadcrumbs: [{ label: 'Medidas' }],
    access: 'read',
  });
  if (!user) return;

  if (canWrite(user)) {
    setPageActions(`<button type="button" class="btn btn-primary" id="btn-new-measure">${icon('plus')} Registar medida</button>`);
    document.getElementById('btn-new-measure')?.addEventListener('click', () => openCreateMeasure());
  }

  try {
    const [turmas, occurrences] = await Promise.all([
      http.get('/api/turmas'),
      http.get('/api/occurrences?limit=100'),
    ]);
    state.turmas = turmas.data || [];
    state.occurrences = occurrences.data || [];
  } catch (err) {
    showApiError(err);
  }

  const situacao = getQueryParam('situacao') || '';
  const estado = getQueryParam('estado') || '';

  root.innerHTML = `
    <div class="stat-grid" id="medidas-stats"></div>
    <div class="filters">
      <div class="field">
        <label for="estado">Estado</label>
        <select id="estado">
          <option value="">Todos</option>
          <option value="Por cumprir" ${estado === 'Por cumprir' ? 'selected' : ''}>Por cumprir</option>
          <option value="Cumprida" ${estado === 'Cumprida' ? 'selected' : ''}>Cumprida</option>
        </select>
      </div>
      <div class="field">
        <label for="situacao">Situação do prazo</label>
        <select id="situacao">
          <option value="">Todas</option>
          <option value="no_prazo" ${situacao === 'no_prazo' ? 'selected' : ''}>No prazo</option>
          <option value="proxima_do_prazo" ${situacao === 'proxima_do_prazo' ? 'selected' : ''}>Prazo próximo</option>
          <option value="vencida" ${situacao === 'vencida' ? 'selected' : ''}>Prazo vencido</option>
          <option value="cumprida" ${situacao === 'cumprida' ? 'selected' : ''}>Cumprida</option>
        </select>
      </div>
      <div class="field">
        <label for="turmaId">Turma</label>
        <select id="turmaId">
          <option value="">Todas</option>
          ${state.turmas.map((t) => `<option value="${escapeHtml(t.id)}">${escapeHtml(t.nome)}</option>`).join('')}
        </select>
      </div>
      <div class="field">
        <label for="alunoId">ID do aluno</label>
        <input id="alunoId" type="text" value="${escapeHtml(getQueryParam('alunoId') || '')}" />
      </div>
      <div class="field-actions">
        <button type="button" class="btn btn-primary" id="btn-search">Filtrar</button>
      </div>
    </div>
    <div id="medidas-list">${loadingHtml()}</div>
  `;

  document.getElementById('btn-search')?.addEventListener('click', () => {
    state.page = 1;
    loadList();
  });
  await loadList();
}

async function loadList() {
  const list = document.getElementById('medidas-list');
  list.innerHTML = loadingHtml();
  try {
    const res = await http.get(`/api/measures${qs({
      estado: document.getElementById('estado')?.value,
      situacao: document.getElementById('situacao')?.value,
      turmaId: document.getElementById('turmaId')?.value,
      alunoId: document.getElementById('alunoId')?.value.trim(),
      page: state.page,
      limit: PAGE_SIZE,
    })}`);

    // stats from a broader fetch when on first page without heavy filters
    updateStats(res.data || []);

    const rows = res.data || [];
    if (!rows.length) {
      list.innerHTML = emptyHtml('Sem medidas', 'Não existem medidas para estes filtros.');
      return;
    }

    const write = canWrite(currentUser());
    list.innerHTML = `
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Aluno</th>
              <th>Descrição</th>
              <th>Registo</th>
              <th>Prazo</th>
              <th>Estado</th>
              <th>Ocorrência</th>
              <th><span class="sr-only">Acções</span></th>
            </tr>
          </thead>
          <tbody>
            ${rows.map((m) => `
              <tr>
                <td>${escapeHtml(m.alunoNome || '—')}</td>
                <td>${escapeHtml(m.descricao)}</td>
                <td>${formatDate(m.dataAplicacao || m.createdAt)}</td>
                <td>${formatDate(m.prazo)}</td>
                <td>${badgeMedida(m)}</td>
                <td>
                  ${m.ocorrenciaId
                    ? `<a href="ocorrencia-detalhes.html?id=${encodeURIComponent(m.ocorrenciaId)}">Ver</a>`
                    : '—'}
                </td>
                <td class="actions">
                  ${write && m.estado === 'Por cumprir'
                    ? `<button type="button" class="btn btn-secondary btn-sm" data-complete="${escapeHtml(m.id)}">Marcar cumprida</button>`
                    : ''}
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
      <div id="medidas-pag">${renderPagination(res.meta)}</div>
    `;

    bindPagination(document.getElementById('medidas-pag'), (page) => {
      state.page = page;
      loadList();
    });

    list.querySelectorAll('[data-complete]').forEach((btn) => {
      btn.addEventListener('click', () => completeMeasure(btn.dataset.complete));
    });
  } catch (err) {
    showApiError(err);
    list.innerHTML = emptyHtml('Erro', err.message);
  }
}

function updateStats(rows) {
  const el = document.getElementById('medidas-stats');
  if (!el) return;
  const porCumprir = rows.filter((m) => m.estado === 'Por cumprir').length;
  const cumpridas = rows.filter((m) => m.estado === 'Cumprida').length;
  const proximas = rows.filter((m) => m.situacao === 'proxima_do_prazo').length;
  const vencidas = rows.filter((m) => m.situacao === 'vencida').length;
  el.innerHTML = `
    <div class="stat-card"><span class="stat-card__label">Por cumprir (página)</span><span class="stat-card__value">${porCumprir}</span></div>
    <div class="stat-card stat-card--success"><span class="stat-card__label">Cumpridas</span><span class="stat-card__value">${cumpridas}</span></div>
    <div class="stat-card stat-card--warning"><span class="stat-card__label">Prazo próximo</span><span class="stat-card__value">${proximas}</span></div>
    <div class="stat-card stat-card--danger"><span class="stat-card__label">Prazo vencido</span><span class="stat-card__value">${vencidas}</span></div>
  `;
}

async function completeMeasure(id) {
  const ok = await confirmModal({
    title: 'Marcar medida como cumprida',
    message: 'Confirma que a medida foi cumprida? Esta acção será gravada no servidor.',
    confirmText: 'Confirmar cumprimento',
  });
  if (!ok) return;
  try {
    await http.patch(`/api/measures/${id}/complete`, {});
    toast('Medida marcada como cumprida.', { type: 'success' });
    await loadList();
  } catch (err) {
    showApiError(err);
  }
}

function openCreateMeasure() {
  const modal = openModal({
    title: 'Registar medida',
    size: 'lg',
    contentHtml: `
      <form id="form-measure" class="form-grid">
        <div class="field full">
          <label for="ocorrenciaId">Ocorrência</label>
          <select id="ocorrenciaId" name="ocorrenciaId" required>
            <option value="">Seleccione…</option>
            ${state.occurrences.map((o) => `
              <option value="${escapeHtml(o.id)}">${escapeHtml(o.titulo)} (${formatDate(o.data)})</option>
            `).join('')}
          </select>
          <span class="error-msg"></span>
        </div>
        <div class="field full">
          <label for="alunoIdForm">Aluno envolvido</label>
          <select id="alunoIdForm" name="alunoId" required>
            <option value="">Seleccione a ocorrência primeiro…</option>
          </select>
          <span class="error-msg"></span>
        </div>
        <div class="field full">
          <label for="descricao">Descrição</label>
          <textarea id="descricao" name="descricao" required></textarea>
          <span class="error-msg"></span>
        </div>
        <div class="field">
          <label for="prazo">Prazo</label>
          <input id="prazo" name="prazo" type="date" required />
          <span class="error-msg"></span>
        </div>
        <p class="full text-muted mb-0">Estado inicial: <strong>Por cumprir</strong> (automático).</p>
      </form>
    `,
    footerHtml: `
      <button type="button" class="btn btn-secondary" data-close-modal>Cancelar</button>
      <button type="button" class="btn btn-primary" id="save-measure">Guardar</button>
    `,
  });

  const alunoSelect = modal.el.querySelector('#alunoIdForm');
  modal.el.querySelector('#ocorrenciaId')?.addEventListener('change', async (e) => {
    const oid = e.target.value;
    alunoSelect.innerHTML = '<option value="">A carregar…</option>';
    if (!oid) return;
    try {
      const res = await http.get(`/api/occurrences/${oid}`);
      const alunos = res.data?.alunos || [];
      alunoSelect.innerHTML = `
        <option value="">Seleccione…</option>
        ${alunos.map((a) => `<option value="${escapeHtml(a.id)}">${escapeHtml(a.nome)}</option>`).join('')}
      `;
    } catch (err) {
      showApiError(err);
      alunoSelect.innerHTML = '<option value="">Erro ao carregar alunos</option>';
    }
  });

  modal.el.querySelector('[data-close-modal]')?.addEventListener('click', modal.close);
  modal.el.querySelector('#save-measure')?.addEventListener('click', async () => {
    const form = modal.el.querySelector('#form-measure');
    const btn = modal.el.querySelector('#save-measure');
    clearFieldErrors(form);
    setButtonLoading(btn, true, 'A guardar…');
    try {
      await http.post('/api/measures', {
        ocorrenciaId: form.ocorrenciaId.value,
        alunoId: form.alunoId.value,
        descricao: form.descricao.value.trim(),
        prazo: form.prazo.value,
      });
      toast('Medida registada.', { type: 'success' });
      modal.close();
      await loadList();
    } catch (err) {
      showApiError(err);
      if (err.errors) applyFieldErrors(form, err.errors);
    } finally {
      setButtonLoading(btn, false);
    }
  });
}

boot();
