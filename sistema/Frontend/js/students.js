import { initAppShell, setPageActions, showApiError, currentUser } from './layout.js';
import { http } from './api.js';
import { canManageAcademic } from './permissions.js';
import {
  loadingHtml, emptyHtml, openModal, toast, applyFieldErrors, clearFieldErrors,
  setButtonLoading, renderPagination, bindPagination, personCell,
} from './components.js';
import { escapeHtml, qs, badgeEstadoAluno, getQueryParam } from './utils.js';
import { PAGE_SIZE, ESTADO_ALUNO_LABELS } from './config.js';
import { icon } from './icons.js';

const root = document.getElementById('alunos-root');
let state = { page: 1, turmas: [], shifts: [] };

async function boot() {
  const user = await initAppShell({
    page: 'alunos',
    title: 'Alunos',
    breadcrumbs: [{ label: 'Alunos' }],
    access: 'read',
  });
  if (!user) return;

  if (canManageAcademic(user)) {
    setPageActions(`<button type="button" class="btn btn-primary" id="btn-new-student">${icon('plus')} Novo aluno</button>`);
    document.getElementById('btn-new-student')?.addEventListener('click', () => openStudentForm());
  }

  try {
    const [turmas, shifts] = await Promise.all([
      http.get('/api/turmas'),
      http.get('/api/shifts'),
    ]);
    state.turmas = turmas.data || [];
    state.shifts = shifts.data || [];
  } catch (err) {
    showApiError(err);
  }

  renderShell();
  await loadList();

  // RF04: abrir directamente o formulário de edição (ex.: link da página de detalhes).
  const editId = getQueryParam('edit');
  if (editId && canManageAcademic(user)) {
    try {
      const res = await http.get(`/api/students/${encodeURIComponent(editId)}`);
      openStudentForm(res.data);
    } catch (err) {
      showApiError(err);
    }
  }
}

function renderShell() {
  root.innerHTML = `
    <div class="filters">
      <div class="field">
        <label for="search">Nome ou n.º processo</label>
        <input id="search" type="search" placeholder="Pesquisar…" value="${escapeHtml(getQueryParam('search') || '')}" />
      </div>
      <div class="field">
        <label for="turmaId">Turma</label>
        <select id="turmaId">
          <option value="">Todas</option>
          ${state.turmas.map((t) => `<option value="${escapeHtml(t.id)}">${escapeHtml(t.nome)}</option>`).join('')}
        </select>
      </div>
      <div class="field">
        <label for="turnoId">Turno</label>
        <select id="turnoId">
          <option value="">Todos</option>
          ${state.shifts.map((s) => `<option value="${escapeHtml(s.id)}">${escapeHtml(s.nome)}</option>`).join('')}
        </select>
      </div>
      <div class="field">
        <label for="estado">Estado</label>
        <select id="estado">
          <option value="">Todos</option>
          <option value="activo">Activo</option>
          <option value="inactivo">Inactivo</option>
          <option value="transferido">Transferido</option>
        </select>
      </div>
      <div class="field-actions">
        <button type="button" class="btn btn-primary" id="btn-search">${icon('search')} Pesquisar</button>
      </div>
    </div>
    <div id="alunos-list">${loadingHtml()}</div>
  `;

  document.getElementById('btn-search')?.addEventListener('click', () => {
    state.page = 1;
    loadList();
  });
}

async function loadList() {
  const list = document.getElementById('alunos-list');
  list.innerHTML = loadingHtml();
  const params = {
    search: document.getElementById('search')?.value.trim(),
    turmaId: document.getElementById('turmaId')?.value,
    turnoId: document.getElementById('turnoId')?.value,
    estado: document.getElementById('estado')?.value,
    page: state.page,
    limit: PAGE_SIZE,
  };

  try {
    const res = await http.get(`/api/students${qs(params)}`);
    const rows = res.data || [];
    if (!rows.length) {
      list.innerHTML = emptyHtml('Sem alunos', 'Não foram encontrados alunos com estes critérios.');
      return;
    }
    list.innerHTML = `
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Aluno</th>
              <th>N.º processo</th>
              <th>Turma</th>
              <th>Turno</th>
              <th>Estado</th>
              <th><span class="sr-only">Acções</span></th>
            </tr>
          </thead>
          <tbody>
            ${rows.map((a) => `
              <tr>
                <td>${personCell(a.nome)}</td>
                <td>${escapeHtml(a.numeroProcesso)}</td>
                <td>${escapeHtml(a.turmaNome || '—')}</td>
                <td>${escapeHtml(a.turnoNome || '—')}</td>
                <td>${badgeEstadoAluno(a.estado)}</td>
                <td class="actions">
                  ${canManageAcademic(currentUser()) ? `<button type="button" class="btn btn-ghost btn-sm" data-edit="${escapeHtml(a.id)}">Editar</button>` : ''}
                  <a class="btn btn-ghost btn-sm" href="aluno-detalhes.html?id=${encodeURIComponent(a.id)}">Detalhes</a>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
      <div id="alunos-pag">${renderPagination(res.meta)}</div>
    `;
    bindPagination(document.getElementById('alunos-pag'), (page) => {
      state.page = page;
      loadList();
    });

    list.querySelectorAll('[data-edit]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        try {
          const res = await http.get(`/api/students/${encodeURIComponent(btn.dataset.edit)}`);
          openStudentForm(res.data);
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

function openStudentForm(student = null) {
  const isEdit = Boolean(student);
  const modal = openModal({
    title: isEdit ? 'Editar aluno' : 'Novo aluno',
    size: 'lg',
    contentHtml: `
      <form id="form-student" class="form-grid">
        <div class="field">
          <label for="nome">Nome completo</label>
          <input id="nome" name="nome" required value="${escapeHtml(student?.nome || '')}" />
          <span class="error-msg"></span>
        </div>
        <div class="field">
          <label for="numeroProcesso">N.º de processo</label>
          <input id="numeroProcesso" name="numeroProcesso" required value="${escapeHtml(student?.numeroProcesso || '')}" />
          <span class="error-msg"></span>
        </div>
        <div class="field">
          <label for="dataNascimento">Data de nascimento</label>
          <input id="dataNascimento" name="dataNascimento" type="date" required value="${escapeHtml(student?.dataNascimento || '')}" />
          <span class="error-msg"></span>
        </div>
        <div class="field">
          <label for="genero">Género</label>
          <select id="genero" name="genero" required>
            <option value="">Seleccione…</option>
            ${['masculino', 'feminino', 'outro'].map((g) => `
              <option value="${g}" ${student?.genero === g ? 'selected' : ''}>${g}</option>
            `).join('')}
          </select>
          <span class="error-msg"></span>
        </div>
        <div class="field">
          <label for="turmaIdForm">Turma</label>
          <select id="turmaIdForm" name="turmaId" required>
            <option value="">Seleccione…</option>
            ${state.turmas.map((t) => `
              <option value="${escapeHtml(t.id)}" ${student?.turmaId === t.id ? 'selected' : ''}>${escapeHtml(t.nome)}</option>
            `).join('')}
          </select>
          <span class="error-msg"></span>
        </div>
        <div class="field">
          <label for="turnoIdForm">Turno</label>
          <select id="turnoIdForm" name="turnoId">
            <option value="">(da turma)</option>
            ${state.shifts.map((s) => `
              <option value="${escapeHtml(s.id)}" ${student?.turnoId === s.id ? 'selected' : ''}>${escapeHtml(s.nome)}</option>
            `).join('')}
          </select>
          <span class="error-msg"></span>
        </div>
        <div class="field">
          <label for="estadoForm">Estado</label>
          <select id="estadoForm" name="estado">
            ${Object.entries(ESTADO_ALUNO_LABELS).map(([value, label]) => `
              <option value="${value}" ${(student?.estado || 'activo') === value ? 'selected' : ''}>${escapeHtml(label)}</option>
            `).join('')}
          </select>
          <span class="hint">
            <strong>Activo</strong>: frequenta a escola e pode receber novas ocorrências.<br>
            <strong>Inactivo</strong>: deixou de frequentar (ex.: desistência); o histórico mantém-se, mas não recebe novas ocorrências.<br>
            <strong>Transferido</strong>: saiu para outra escola; o histórico mantém-se, mas não recebe novas ocorrências.
          </span>
        </div>
      </form>
    `,
    footerHtml: `
      <button type="button" class="btn btn-secondary" data-close-modal>Cancelar</button>
      <button type="button" class="btn btn-primary" id="save-student">Guardar</button>
    `,
  });

  modal.el.querySelector('[data-close-modal]')?.addEventListener('click', modal.close);
  modal.el.querySelector('#save-student')?.addEventListener('click', async () => {
    const form = modal.el.querySelector('#form-student');
    const btn = modal.el.querySelector('#save-student');
    clearFieldErrors(form);
    const body = {
      nome: form.nome.value.trim(),
      numeroProcesso: form.numeroProcesso.value.trim(),
      dataNascimento: form.dataNascimento.value,
      genero: form.genero.value,
      turmaId: form.turmaId.value,
      turnoId: form.turnoId.value || undefined,
      estado: form.estado.value,
    };
    setButtonLoading(btn, true, 'A guardar…');
    try {
      if (isEdit) await http.put(`/api/students/${student.id}`, body);
      else await http.post('/api/students', body);
      toast(isEdit ? 'Aluno actualizado.' : 'Aluno criado.', { type: 'success' });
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
