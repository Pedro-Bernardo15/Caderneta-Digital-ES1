import { initAppShell, setPageActions, showApiError } from './layout.js';
import { http } from './api.js';
import { canWrite } from './permissions.js';
import {
  loadingHtml, emptyHtml, renderPagination, bindPagination, personCell,
} from './components.js';
import { escapeHtml, qs, formatDate, badgeGravidade, labelGravidade, getQueryParam } from './utils.js';
import { PAGE_SIZE, GRAVIDADE_LABELS } from './config.js';
import { icon } from './icons.js';

const root = document.getElementById('ocorrencias-root');
let state = { page: 1, turmas: [] };

async function boot() {
  const user = await initAppShell({
    page: 'ocorrencias',
    title: 'Ocorrências',
    breadcrumbs: [{ label: 'Ocorrências' }],
    access: 'read',
  });
  if (!user) return;

  if (canWrite(user)) {
    setPageActions(`<a class="btn btn-primary" href="ocorrencia-form.html">${icon('plus')} Registar ocorrência</a>`);
  }

  try {
    const turmas = await http.get('/api/turmas');
    state.turmas = turmas.data || [];
  } catch (err) {
    showApiError(err);
  }

  root.innerHTML = `
    <div class="filters">
      <div class="field">
        <label for="search">Pesquisar</label>
        <input id="search" type="search" placeholder="Título…" value="${escapeHtml(getQueryParam('search') || '')}" />
      </div>
      <div class="field">
        <label for="de">De</label>
        <input id="de" type="date" value="${escapeHtml(getQueryParam('de') || '')}" />
      </div>
      <div class="field">
        <label for="ate">Até</label>
        <input id="ate" type="date" value="${escapeHtml(getQueryParam('ate') || '')}" />
      </div>
      <div class="field">
        <label for="turmaId">Turma</label>
        <select id="turmaId">
          <option value="">Todas</option>
          ${state.turmas.map((t) => `<option value="${escapeHtml(t.id)}">${escapeHtml(t.nome)}</option>`).join('')}
        </select>
      </div>
      <div class="field">
        <label for="gravidade">Gravidade</label>
        <select id="gravidade">
          <option value="">Todas</option>
          ${Object.entries(GRAVIDADE_LABELS).map(([k, v]) => `<option value="${k}">${escapeHtml(v)}</option>`).join('')}
        </select>
      </div>
      <div class="field">
        <label for="alunoId">ID do aluno</label>
        <input id="alunoId" type="text" placeholder="Opcional" value="${escapeHtml(getQueryParam('alunoId') || '')}" />
      </div>
      <div class="field-actions">
        <button type="button" class="btn btn-primary" id="btn-search">Filtrar</button>
      </div>
    </div>
    <div id="ocorrencias-list">${loadingHtml()}</div>
  `;

  document.getElementById('btn-search')?.addEventListener('click', () => {
    state.page = 1;
    loadList();
  });
  await loadList();
}

async function loadList() {
  const list = document.getElementById('ocorrencias-list');
  list.innerHTML = loadingHtml();
  try {
    const res = await http.get(`/api/occurrences${qs({
      search: document.getElementById('search')?.value.trim(),
      de: document.getElementById('de')?.value,
      ate: document.getElementById('ate')?.value,
      turmaId: document.getElementById('turmaId')?.value,
      gravidade: document.getElementById('gravidade')?.value,
      alunoId: document.getElementById('alunoId')?.value.trim(),
      page: state.page,
      limit: PAGE_SIZE,
    })}`);
    const rows = res.data || [];
    if (!rows.length) {
      list.innerHTML = emptyHtml('Sem ocorrências', 'Não existem ocorrências para estes filtros.');
      return;
    }
    list.innerHTML = `
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Título</th>
              <th>Data</th>
              <th>Gravidade</th>
              <th>Alunos</th>
              <th>N.º</th>
              <th>Responsável</th>
              <th><span class="sr-only">Acções</span></th>
            </tr>
          </thead>
          <tbody>
            ${rows.map((o) => {
              const nomes = (o.alunos || []).map((a) => a.nome).join(', ')
                || (o.alunoIds || []).length + ' aluno(s)';
              return `
                <tr>
                  <td><strong>${escapeHtml(o.titulo)}</strong></td>
                  <td>${formatDate(o.data)}</td>
                  <td>${badgeGravidade(o.gravidade)}</td>
                  <td>${escapeHtml(typeof nomes === 'string' ? nomes : String(nomes))}</td>
                  <td>${(o.alunos || o.alunoIds || []).length}</td>
                  <td>${escapeHtml(o.responsavelNome || o.createdByNome || '—')}</td>
                  <td><a class="btn btn-ghost btn-sm" href="ocorrencia-detalhes.html?id=${encodeURIComponent(o.id)}">Ver</a></td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
      <div id="ocorrencias-pag">${renderPagination(res.meta)}</div>
    `;
    bindPagination(document.getElementById('ocorrencias-pag'), (page) => {
      state.page = page;
      loadList();
    });
  } catch (err) {
    showApiError(err);
    list.innerHTML = emptyHtml('Erro', err.message);
  }
}

boot();
