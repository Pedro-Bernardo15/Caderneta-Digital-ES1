import { initAppShell, setPageActions, showApiError, currentUser } from './layout.js';
import { http } from './api.js';
import { canWrite, can } from './permissions.js';
import {
  loadingHtml, emptyHtml, openModal, toast, applyFieldErrors, clearFieldErrors, setButtonLoading,
} from './components.js';
import { escapeHtml, qs } from './utils.js';
import { icon } from './icons.js';

const root = document.getElementById('turmas-root');
let cache = { shifts: [], courses: [], classes: [], turmas: [] };

async function boot() {
  const user = await initAppShell({
    page: 'turmas',
    title: 'Turmas e estrutura académica',
    breadcrumbs: [{ label: 'Turmas' }],
    access: 'read',
  });
  if (!user) return;

  if (canWrite(user)) {
    setPageActions(`
      <button type="button" class="btn btn-secondary" id="btn-new-shift">${icon('plus')} Turno</button>
      <button type="button" class="btn btn-secondary" id="btn-new-course">${icon('plus')} Curso</button>
      <button type="button" class="btn btn-secondary" id="btn-new-class">${icon('plus')} Classe</button>
      <button type="button" class="btn btn-primary" id="btn-new-turma">${icon('plus')} Turma</button>
    `);
    document.getElementById('btn-new-shift')?.addEventListener('click', () => openCreateShift());
    document.getElementById('btn-new-course')?.addEventListener('click', () => openCreateCourse());
    document.getElementById('btn-new-class')?.addEventListener('click', () => openCreateClass());
    document.getElementById('btn-new-turma')?.addEventListener('click', () => openCreateTurma());
  }

  await reload();
}

async function reload() {
  root.innerHTML = loadingHtml();
  try {
    const [shifts, courses, classes, turmas] = await Promise.all([
      http.get('/api/shifts'),
      http.get('/api/courses'),
      http.get('/api/classes'),
      http.get('/api/turmas'),
    ]);
    cache = {
      shifts: shifts.data || [],
      courses: courses.data || [],
      classes: classes.data || [],
      turmas: turmas.data || [],
    };
    render();
  } catch (err) {
    showApiError(err);
    root.innerHTML = emptyHtml('Erro', err.message);
  }
}

function render() {
  const user = currentUser();
  const write = canWrite(user);
  const coord = can(user, 'coordinatorOnly');

  root.innerHTML = `
    <div class="filters" id="turma-filters">
      <div class="field">
        <label for="f-search">Pesquisar</label>
        <input id="f-search" type="search" placeholder="Nome da turma…" />
      </div>
      <div class="field">
        <label for="f-turno">Turno</label>
        <select id="f-turno">
          <option value="">Todos</option>
          ${cache.shifts.map((s) => `<option value="${escapeHtml(s.id)}">${escapeHtml(s.nome)}</option>`).join('')}
        </select>
      </div>
      <div class="field">
        <label for="f-curso">Curso</label>
        <select id="f-curso">
          <option value="">Todos</option>
          ${cache.courses.map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.nome)}</option>`).join('')}
        </select>
      </div>
      <div class="field-actions">
        <button type="button" class="btn btn-primary" id="btn-filter">Filtrar</button>
      </div>
    </div>

    <div class="panel-grid mb-2">
      <section class="card">
        <div class="card__header"><h2>Turnos</h2></div>
        ${listSimple(cache.shifts, 'Nenhum turno')}
      </section>
      <section class="card">
        <div class="card__header"><h2>Cursos</h2></div>
        ${listSimple(cache.courses, 'Nenhum curso')}
      </section>
    </div>

    <section class="card mb-2">
      <div class="card__header"><h2>Classes</h2></div>
      ${cache.classes.length ? `
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Nome</th><th>Curso</th></tr></thead>
            <tbody>
              ${cache.classes.map((c) => `
                <tr><td>${escapeHtml(c.nome)}</td><td>${escapeHtml(c.cursoNome || '—')}</td></tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      ` : emptyHtml('Sem classes')}
    </section>

    <section class="card">
      <div class="card__header"><h2>Turmas</h2></div>
      <div id="turmas-table"></div>
    </section>
  `;

  const applyFilter = () => {
    const search = document.getElementById('f-search').value.trim().toLowerCase();
    const turnoId = document.getElementById('f-turno').value;
    const cursoId = document.getElementById('f-curso').value;
    const filtered = cache.turmas.filter((t) => {
      if (turnoId && t.turnoId !== turnoId) return false;
      if (cursoId && t.cursoId !== cursoId) return false;
      if (search && !String(t.nome).toLowerCase().includes(search)) return false;
      return true;
    });
    document.getElementById('turmas-table').innerHTML = renderTurmasTable(filtered);
    document.querySelectorAll('[data-turma-id]').forEach((btn) => {
      btn.addEventListener('click', () => openTurmaDetail(btn.dataset.turmaId));
    });
  };

  document.getElementById('btn-filter')?.addEventListener('click', applyFilter);
  document.getElementById('f-search')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') applyFilter();
  });
  applyFilter();

  // silence unused for linter-like clarity
  void write;
  void coord;
}

function listSimple(items, empty) {
  if (!items.length) return emptyHtml(empty);
  return `<ul style="margin:0;padding-left:1.1rem">${items.map((i) => `<li>${escapeHtml(i.nome)}</li>`).join('')}</ul>`;
}

function renderTurmasTable(list) {
  if (!list.length) return emptyHtml('Sem turmas', 'Ajuste os filtros ou crie uma nova turma.');
  return `
    <div class="table-wrap">
      <table class="data-table">
        <thead>
          <tr>
            <th>Turma</th>
            <th>Turno</th>
            <th>Curso</th>
            <th>Classe</th>
            <th>Ano lectivo</th>
            <th>Alunos</th>
            <th><span class="sr-only">Acções</span></th>
          </tr>
        </thead>
        <tbody>
          ${list.map((t) => `
            <tr>
              <td><strong>${escapeHtml(t.nome)}</strong></td>
              <td>${escapeHtml(t.turnoNome || '—')}</td>
              <td>${escapeHtml(t.cursoNome || '—')}</td>
              <td>${escapeHtml(t.classeNome || '—')}</td>
              <td>${escapeHtml(t.anoLectivo || '—')}</td>
              <td>${t.totalAlunos ?? '—'}</td>
              <td><button type="button" class="btn btn-ghost btn-sm" data-turma-id="${escapeHtml(t.id)}">Detalhes</button></td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

async function openTurmaDetail(id) {
  try {
    const res = await http.get(`/api/turmas/${id}`);
    const t = res.data;
    openModal({
      title: t.nome,
      size: 'lg',
      contentHtml: `
        <dl class="detail-grid mb-2">
          <div class="detail-item"><dt>Turno</dt><dd>${escapeHtml(t.turnoNome || '—')}</dd></div>
          <div class="detail-item"><dt>Curso</dt><dd>${escapeHtml(t.cursoNome || '—')}</dd></div>
          <div class="detail-item"><dt>Classe</dt><dd>${escapeHtml(t.classeNome || '—')}</dd></div>
          <div class="detail-item"><dt>Ano lectivo</dt><dd>${escapeHtml(t.anoLectivo || '—')}</dd></div>
        </dl>
        <h3 class="mb-1">Alunos (${(t.alunos || []).length})</h3>
        ${(t.alunos || []).length ? `
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Nome</th><th>N.º processo</th><th>Estado</th><th><span class="sr-only">Acções</span></th></tr></thead>
              <tbody>
                ${(t.alunos || []).map((a) => `
                  <tr>
                    <td>${escapeHtml(a.nome)}</td>
                    <td>${escapeHtml(a.numeroProcesso)}</td>
                    <td>${escapeHtml(a.estado)}</td>
                    <td><a href="aluno-detalhes.html?id=${encodeURIComponent(a.id)}">Ver</a></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        ` : emptyHtml('Sem alunos nesta turma')}
      `,
    });
  } catch (err) {
    showApiError(err);
  }
}

function openCreateShift() {
  const modal = openModal({
    title: 'Novo turno',
    contentHtml: `
      <form id="form-shift">
        <div class="field mb-2">
          <label for="shift-nome">Nome</label>
          <input id="shift-nome" name="nome" required />
          <span class="error-msg"></span>
        </div>
        <div class="field">
          <label for="shift-desc">Descrição (opcional)</label>
          <textarea id="shift-desc" name="descricao"></textarea>
        </div>
      </form>
    `,
    footerHtml: `
      <button type="button" class="btn btn-secondary" data-close-modal>Cancelar</button>
      <button type="button" class="btn btn-primary" id="save-shift">Guardar</button>
    `,
  });
  modal.el.querySelector('[data-close-modal]')?.addEventListener('click', modal.close);
  modal.el.querySelector('#save-shift')?.addEventListener('click', async () => {
    const form = modal.el.querySelector('#form-shift');
    const btn = modal.el.querySelector('#save-shift');
    setButtonLoading(btn, true, 'A guardar…');
    try {
      await http.post('/api/shifts', {
        nome: form.nome.value.trim(),
        descricao: form.descricao.value.trim() || undefined,
      });
      toast('Turno criado.', { type: 'success' });
      modal.close();
      await reload();
    } catch (err) {
      showApiError(err);
      if (err.errors) applyFieldErrors(form, err.errors);
    } finally {
      setButtonLoading(btn, false);
    }
  });
}

function openCreateCourse() {
  const modal = openModal({
    title: 'Novo curso',
    contentHtml: `
      <form id="form-course">
        <div class="field mb-2">
          <label for="course-nome">Nome</label>
          <input id="course-nome" name="nome" required />
          <span class="error-msg"></span>
        </div>
        <div class="field">
          <label for="course-desc">Descrição (opcional)</label>
          <textarea id="course-desc" name="descricao"></textarea>
        </div>
      </form>
    `,
    footerHtml: `
      <button type="button" class="btn btn-secondary" data-close-modal>Cancelar</button>
      <button type="button" class="btn btn-primary" id="save-course">Guardar</button>
    `,
  });
  modal.el.querySelector('[data-close-modal]')?.addEventListener('click', modal.close);
  modal.el.querySelector('#save-course')?.addEventListener('click', async () => {
    const form = modal.el.querySelector('#form-course');
    const btn = modal.el.querySelector('#save-course');
    setButtonLoading(btn, true, 'A guardar…');
    try {
      await http.post('/api/courses', {
        nome: form.nome.value.trim(),
        descricao: form.descricao.value.trim() || undefined,
      });
      toast('Curso criado.', { type: 'success' });
      modal.close();
      await reload();
    } catch (err) {
      showApiError(err);
      if (err.errors) applyFieldErrors(form, err.errors);
    } finally {
      setButtonLoading(btn, false);
    }
  });
}

function openCreateClass() {
  const modal = openModal({
    title: 'Nova classe',
    contentHtml: `
      <form id="form-class">
        <div class="field mb-2">
          <label for="class-nome">Nome</label>
          <input id="class-nome" name="nome" required />
          <span class="error-msg"></span>
        </div>
        <div class="field">
          <label for="class-curso">Curso</label>
          <select id="class-curso" name="cursoId" required>
            <option value="">Seleccione…</option>
            ${cache.courses.map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.nome)}</option>`).join('')}
          </select>
          <span class="error-msg"></span>
        </div>
      </form>
    `,
    footerHtml: `
      <button type="button" class="btn btn-secondary" data-close-modal>Cancelar</button>
      <button type="button" class="btn btn-primary" id="save-class">Guardar</button>
    `,
  });
  modal.el.querySelector('[data-close-modal]')?.addEventListener('click', modal.close);
  modal.el.querySelector('#save-class')?.addEventListener('click', async () => {
    const form = modal.el.querySelector('#form-class');
    const btn = modal.el.querySelector('#save-class');
    clearFieldErrors(form);
    setButtonLoading(btn, true, 'A guardar…');
    try {
      await http.post('/api/classes', {
        nome: form.nome.value.trim(),
        cursoId: form.cursoId.value,
      });
      toast('Classe criada.', { type: 'success' });
      modal.close();
      await reload();
    } catch (err) {
      showApiError(err);
      if (err.errors) applyFieldErrors(form, err.errors);
    } finally {
      setButtonLoading(btn, false);
    }
  });
}

function openCreateTurma() {
  const year = new Date().getFullYear();
  const modal = openModal({
    title: 'Nova turma',
    contentHtml: `
      <form id="form-turma" class="form-grid">
        <div class="field full">
          <label for="turma-nome">Nome</label>
          <input id="turma-nome" name="nome" required />
          <span class="error-msg"></span>
        </div>
        <div class="field">
          <label for="turma-turno">Turno</label>
          <select id="turma-turno" name="turnoId" required>
            <option value="">Seleccione…</option>
            ${cache.shifts.map((s) => `<option value="${escapeHtml(s.id)}">${escapeHtml(s.nome)}</option>`).join('')}
          </select>
          <span class="error-msg"></span>
        </div>
        <div class="field">
          <label for="turma-curso">Curso</label>
          <select id="turma-curso" name="cursoId" required>
            <option value="">Seleccione…</option>
            ${cache.courses.map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.nome)}</option>`).join('')}
          </select>
          <span class="error-msg"></span>
        </div>
        <div class="field">
          <label for="turma-classe">Classe</label>
          <select id="turma-classe" name="classeId" required>
            <option value="">Seleccione…</option>
            ${cache.classes.map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.nome)}</option>`).join('')}
          </select>
          <span class="error-msg"></span>
        </div>
        <div class="field">
          <label for="turma-ano">Ano lectivo</label>
          <input id="turma-ano" name="anoLectivo" value="${year}" required />
          <span class="hint">Ex.: ${year} ou ${year}/${year + 1}</span>
          <span class="error-msg"></span>
        </div>
      </form>
    `,
    footerHtml: `
      <button type="button" class="btn btn-secondary" data-close-modal>Cancelar</button>
      <button type="button" class="btn btn-primary" id="save-turma">Guardar</button>
    `,
  });
  modal.el.querySelector('[data-close-modal]')?.addEventListener('click', modal.close);
  modal.el.querySelector('#save-turma')?.addEventListener('click', async () => {
    const form = modal.el.querySelector('#form-turma');
    const btn = modal.el.querySelector('#save-turma');
    clearFieldErrors(form);
    setButtonLoading(btn, true, 'A guardar…');
    try {
      await http.post('/api/turmas', {
        nome: form.nome.value.trim(),
        turnoId: form.turnoId.value,
        cursoId: form.cursoId.value,
        classeId: form.classeId.value,
        anoLectivo: form.anoLectivo.value.trim(),
      });
      toast('Turma criada.', { type: 'success' });
      modal.close();
      await reload();
    } catch (err) {
      showApiError(err);
      if (err.errors) applyFieldErrors(form, err.errors);
    } finally {
      setButtonLoading(btn, false);
    }
  });
}

boot();
