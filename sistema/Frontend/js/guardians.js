import { initAppShell, setPageActions, showApiError, currentUser } from './layout.js';
import { http } from './api.js';
import { canManageGuardians } from './permissions.js';
import {
  loadingHtml, emptyHtml, openModal, toast, applyFieldErrors, clearFieldErrors,
  setButtonLoading, renderPagination, bindPagination,
} from './components.js';
import { escapeHtml, qs, debounce } from './utils.js';
import { PAGE_SIZE } from './config.js';
import { icon } from './icons.js';

const root = document.getElementById('encarregados-root');
let page = 1;

async function boot() {
  const user = await initAppShell({
    page: 'encarregados',
    title: 'Encarregados de Educação',
    breadcrumbs: [{ label: 'Encarregados' }],
    access: 'followUp',
  });
  if (!user) return;

  if (canManageGuardians(user)) {
    setPageActions(`
      <button type="button" class="btn btn-secondary" id="btn-link">${icon('plus')} Associar a aluno</button>
      <button type="button" class="btn btn-primary" id="btn-new">${icon('plus')} Novo encarregado</button>
    `);
    document.getElementById('btn-new')?.addEventListener('click', openCreate);
    document.getElementById('btn-link')?.addEventListener('click', openLink);
  }

  root.innerHTML = `
    <div class="filters">
      <div class="field">
        <label for="search">Pesquisar</label>
        <input id="search" type="search" placeholder="Nome ou contacto…" />
      </div>
      <div class="field-actions">
        <button type="button" class="btn btn-primary" id="btn-search">Pesquisar</button>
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
    const res = await http.get(`/api/guardians${qs({
      search: document.getElementById('search')?.value.trim(),
      page,
      limit: PAGE_SIZE,
    })}`);
    const rows = res.data || [];
    if (!rows.length) {
      list.innerHTML = emptyHtml('Sem encarregados');
      return;
    }
    list.innerHTML = `
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Nome</th><th>Contacto</th><th>Email</th><th>Alunos</th></tr></thead>
          <tbody>
            ${rows.map((g) => `
              <tr>
                <td><strong>${escapeHtml(g.nome)}</strong></td>
                <td>${escapeHtml(g.contacto || '—')}</td>
                <td>${escapeHtml(g.email || '—')}</td>
                <td>${(g.alunos || []).map((a) => escapeHtml(a.alunoNome || '—')).join(', ') || '—'}</td>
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
  const modal = openModal({
    title: 'Novo encarregado',
    contentHtml: `
      <form id="form-g">
        <div class="field mb-2"><label>Nome</label><input name="nome" required /><span class="error-msg"></span></div>
        <div class="field mb-2"><label>Contacto</label><input name="contacto" required /><span class="error-msg"></span></div>
        <div class="field mb-2"><label>Email</label><input name="email" type="email" /><span class="error-msg"></span></div>
        <div class="field"><label>Observações</label><textarea name="observacoes"></textarea></div>
      </form>
    `,
    footerHtml: `<button type="button" class="btn btn-secondary" data-close-modal>Cancelar</button>
      <button type="button" class="btn btn-primary" id="save">Guardar</button>`,
  });
  modal.el.querySelector('[data-close-modal]')?.addEventListener('click', modal.close);
  modal.el.querySelector('#save')?.addEventListener('click', async () => {
    const form = modal.el.querySelector('#form-g');
    const btn = modal.el.querySelector('#save');
    clearFieldErrors(form);
    setButtonLoading(btn, true, 'A guardar…');
    try {
      await http.post('/api/guardians', {
        nome: form.nome.value.trim(),
        contacto: form.contacto.value.trim(),
        email: form.email.value.trim() || undefined,
        observacoes: form.observacoes.value.trim() || undefined,
      });
      toast('Encarregado registado.', { type: 'success' });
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

function openLink() {
  const modal = openModal({
    title: 'Associar encarregado a aluno',
    contentHtml: `
      <form id="form-link">
        <div class="field mb-2">
          <label>Pesquisar aluno</label>
          <input id="aluno-search" type="search" placeholder="Nome…" />
          <div id="aluno-results" class="search-results hidden"></div>
          <input type="hidden" name="alunoId" />
          <p class="hint" id="aluno-picked">Nenhum aluno seleccionado.</p>
          <span class="error-msg"></span>
        </div>
        <div class="field mb-2">
          <label>Pesquisar encarregado</label>
          <input id="g-search" type="search" placeholder="Nome…" />
          <div id="g-results" class="search-results hidden"></div>
          <input type="hidden" name="encarregadoId" />
          <p class="hint" id="g-picked">Nenhum encarregado seleccionado.</p>
          <span class="error-msg"></span>
        </div>
        <div class="field">
          <label>Parentesco</label>
          <input name="parentesco" required placeholder="Ex.: Mãe, Pai, Tio…" />
          <span class="error-msg"></span>
        </div>
      </form>
    `,
    footerHtml: `<button type="button" class="btn btn-secondary" data-close-modal>Cancelar</button>
      <button type="button" class="btn btn-primary" id="save-link">Associar</button>`,
  });

  const form = modal.el.querySelector('#form-link');
  wireSearch(modal.el.querySelector('#aluno-search'), modal.el.querySelector('#aluno-results'), async (q) => {
    const res = await http.get(`/api/students?search=${encodeURIComponent(q)}&limit=6`);
    return res.data || [];
  }, (item) => {
    form.alunoId.value = item.id;
    modal.el.querySelector('#aluno-picked').textContent = `Aluno: ${item.nome}`;
  }, (s) => `${s.nome} · ${s.numeroProcesso}`);

  wireSearch(modal.el.querySelector('#g-search'), modal.el.querySelector('#g-results'), async (q) => {
    const res = await http.get(`/api/guardians?search=${encodeURIComponent(q)}&limit=6`);
    return res.data || [];
  }, (item) => {
    form.encarregadoId.value = item.id;
    modal.el.querySelector('#g-picked').textContent = `Encarregado: ${item.nome}`;
  }, (g) => `${g.nome} · ${g.contacto}`);

  modal.el.querySelector('[data-close-modal]')?.addEventListener('click', modal.close);
  modal.el.querySelector('#save-link')?.addEventListener('click', async () => {
    const btn = modal.el.querySelector('#save-link');
    clearFieldErrors(form);
    setButtonLoading(btn, true, 'A associar…');
    try {
      await http.post(`/api/students/${form.alunoId.value}/guardians`, {
        encarregadoId: form.encarregadoId.value,
        parentesco: form.parentesco.value.trim(),
      });
      toast('Associação criada.', { type: 'success' });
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

function wireSearch(input, resultsEl, fetcher, onPick, labelFn) {
  input?.addEventListener('input', debounce(async () => {
    const q = input.value.trim();
    if (q.length < 2) {
      resultsEl.classList.add('hidden');
      return;
    }
    try {
      const rows = await fetcher(q);
      resultsEl.innerHTML = rows.map((r) => `
        <button type="button" data-id="${escapeHtml(r.id)}">${escapeHtml(labelFn(r))}</button>
      `).join('') || '<button type="button" disabled>Sem resultados</button>';
      resultsEl.classList.remove('hidden');
      resultsEl.querySelectorAll('button[data-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = rows.find((r) => r.id === btn.dataset.id);
          if (item) onPick(item);
          resultsEl.classList.add('hidden');
          input.value = '';
        });
      });
    } catch (err) {
      showApiError(err);
    }
  }, 280));
}

boot();
