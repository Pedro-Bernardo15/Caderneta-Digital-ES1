import { initAppShell, setPageActions, showApiError } from './layout.js';
import { http } from './api.js';
import { canManageGuardians } from './permissions.js';
import {
  loadingHtml, emptyHtml, openModal, toast, applyFieldErrors, clearFieldErrors,
  setButtonLoading,
} from './components.js';
import { escapeHtml, formatDateTime, debounce, todayISO } from './utils.js';
import { icon } from './icons.js';

const MEIOS = ['telefone', 'sms', 'whatsapp', 'email', 'presencial', 'carta', 'outro'];
const root = document.getElementById('contactos-root');
let selectedStudent = null;

async function boot() {
  const user = await initAppShell({
    page: 'contactos',
    title: 'Contactos realizados',
    breadcrumbs: [{ label: 'Contactos' }],
    access: 'followUp',
  });
  if (!user) return;

  if (canManageGuardians(user)) {
    setPageActions(`<button type="button" class="btn btn-primary" id="btn-new">${icon('plus')} Registar contacto</button>`);
    document.getElementById('btn-new')?.addEventListener('click', openCreate);
  }

  root.innerHTML = `
    <div class="filters">
      <div class="field">
        <label for="aluno-search">Aluno</label>
        <input id="aluno-search" type="search" placeholder="Pesquisar aluno para ver contactos…" />
        <div id="aluno-results" class="search-results hidden"></div>
      </div>
    </div>
    <div id="list">
      <div class="alert alert-info">
        Pesquise um aluno para consultar os contactos realizados com o seu <strong>Encarregado de Educação</strong>.
        O contacto é sempre com o encarregado; o aluno serve apenas para associar o registo ao processo dele.
      </div>
    </div>
  `;

  const results = document.getElementById('aluno-results');
  document.getElementById('aluno-search')?.addEventListener('input', debounce(async (e) => {
    const q = e.target.value.trim();
    if (q.length < 2) {
      results.classList.add('hidden');
      return;
    }
    try {
      const res = await http.get(`/api/students?search=${encodeURIComponent(q)}&limit=8`);
      const rows = res.data || [];
      results.innerHTML = rows.map((s) => `
        <button type="button" data-id="${escapeHtml(s.id)}">${escapeHtml(s.nome)} · ${escapeHtml(s.numeroProcesso)}</button>
      `).join('') || '<button type="button" disabled>Sem resultados</button>';
      results.classList.remove('hidden');
      results.querySelectorAll('button[data-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          results.classList.add('hidden');
          document.getElementById('aluno-search').value = btn.textContent;
          selectedStudent = rows.find((r) => r.id === btn.dataset.id) || { id: btn.dataset.id, nome: btn.textContent };
          loadForStudent(btn.dataset.id);
        });
      });
    } catch (err) {
      showApiError(err);
    }
  }, 280));
}

async function loadForStudent(alunoId) {
  const list = document.getElementById('list');
  list.innerHTML = loadingHtml();
  try {
    const res = await http.get(`/api/students/${alunoId}/contacts`);
    const rows = res.data || [];
    if (!rows.length) {
      list.innerHTML = emptyHtml('Sem contactos', 'Ainda não há contactos registados para este aluno.');
      return;
    }
    list.innerHTML = `
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Data</th><th>Meio</th><th>Encarregado contactado</th><th>Resumo do contacto</th></tr></thead>
          <tbody>
            ${rows.map((c) => `
              <tr>
                <td>${formatDateTime(c.data)}</td>
                <td>${escapeHtml(c.meioContacto)}</td>
                <td>${escapeHtml(c.encarregadoNome || '—')}</td>
                <td>${escapeHtml(c.resumo)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  } catch (err) {
    showApiError(err);
    list.innerHTML = emptyHtml('Erro', err.message);
  }
}

function openCreate() {
  const modal = openModal({
    title: 'Registar contacto com o encarregado',
    contentHtml: `
      <form id="form-c">
        <div class="alert alert-info mb-2">
          O contacto é feito com o <strong>Encarregado de Educação</strong> do aluno (telefone, SMS, WhatsApp,
          email ou presencialmente). O aluno é identificado apenas para ligar o contacto ao seu processo.
        </div>
        <div class="field mb-2">
          <label for="c-aluno">Aluno</label>
          <input id="c-aluno" type="search" placeholder="Pesquisar por nome ou n.º de processo…" autocomplete="off" />
          <div id="c-aluno-results" class="search-results hidden"></div>
          <input type="hidden" name="alunoId" value="${escapeHtml(selectedStudent?.id || '')}" />
          <p class="hint" id="c-aluno-picked">${selectedStudent ? `Seleccionado: ${escapeHtml(selectedStudent.nome)}` : 'Nenhum aluno seleccionado.'}</p>
          <span class="error-msg"></span>
        </div>
        <div class="field mb-2">
          <label for="c-guardian">Encarregado de Educação contactado</label>
          <input id="c-guardian" type="search" placeholder="Pesquisar por nome do encarregado…" autocomplete="off" />
          <div id="c-guardian-results" class="search-results hidden"></div>
          <input type="hidden" name="encarregadoId" />
          <p class="hint" id="c-guardian-picked">Nenhum encarregado seleccionado.</p>
          <span class="error-msg"></span>
        </div>
        <div class="field mb-2">
          <label>Data</label>
          <input name="data" type="datetime-local" value="${todayISO()}T09:00" required />
          <span class="error-msg"></span>
        </div>
        <div class="field mb-2">
          <label>Meio de contacto</label>
          <select name="meioContacto" required>
            ${MEIOS.map((m) => `<option value="${m}">${m}</option>`).join('')}
          </select>
          <span class="error-msg"></span>
        </div>
        <div class="field">
          <label>Resumo do contacto</label>
          <textarea name="resumo" required placeholder="Ex.: Encarregado informado da ocorrência e da medida aplicada; comprometeu-se a acompanhar o aluno."></textarea>
          <span class="hint">Registe o que foi falado e o que ficou combinado, para consulta futura.</span>
          <span class="error-msg"></span>
        </div>
      </form>
    `,
    footerHtml: `<button type="button" class="btn btn-secondary" data-close-modal>Cancelar</button>
      <button type="button" class="btn btn-primary" id="save">Guardar</button>`,
  });
  modal.el.querySelector('[data-close-modal]')?.addEventListener('click', modal.close);
  bindContactPicker(modal.el, 'c-aluno', 'c-aluno-results', 'c-aluno-picked', 'alunoId', '/api/students', (s) => `${s.numeroProcesso || ''}`);
  bindContactPicker(modal.el, 'c-guardian', 'c-guardian-results', 'c-guardian-picked', 'encarregadoId', '/api/guardians', (g) => `${g.contacto || g.email || ''}`);
  modal.el.querySelector('#save')?.addEventListener('click', async () => {
    const form = modal.el.querySelector('#form-c');
    const btn = modal.el.querySelector('#save');
    clearFieldErrors(form);

    const missing = [];
    if (!form.alunoId.value) missing.push({ field: 'alunoId', message: 'Seleccione o aluno.' });
    if (!form.encarregadoId.value) missing.push({ field: 'encarregadoId', message: 'Seleccione o encarregado.' });
    if (missing.length) {
      applyFieldErrors(form, missing);
      return;
    }

    setButtonLoading(btn, true, 'A guardar…');
    try {
      let data = form.data.value;
      if (data && data.includes('T')) data = data.slice(0, 16);
      await http.post('/api/contacts', {
        alunoId: form.alunoId.value,
        encarregadoId: form.encarregadoId.value,
        data,
        meioContacto: form.meioContacto.value,
        resumo: form.resumo.value.trim(),
      });
      toast('Contacto registado.', { type: 'success' });
      const alunoId = form.alunoId.value;
      modal.close();
      if (alunoId) loadForStudent(alunoId);
    } catch (err) {
      showApiError(err);
      if (err.errors) applyFieldErrors(form, err.errors);
    } finally {
      setButtonLoading(btn, false);
    }
  });
}

/** Pesquisa por nome e guarda o ID escolhido num campo oculto (evita pedir UUIDs ao utilizador). */
function bindContactPicker(modal, inputId, resultsId, pickedId, fieldName, endpoint, subtitle) {
  const input = modal.querySelector(`#${inputId}`);
  const results = modal.querySelector(`#${resultsId}`);
  const picked = modal.querySelector(`#${pickedId}`);
  const hidden = modal.querySelector(`[name="${fieldName}"]`);
  const form = modal.querySelector('#form-c');

  input.addEventListener('input', debounce(async () => {
    const q = input.value.trim();
    if (q.length < 2) {
      results.classList.add('hidden');
      return;
    }
    try {
      const res = await http.get(`${endpoint}?search=${encodeURIComponent(q)}&limit=6`);
      const rows = res.data || [];
      results.innerHTML = rows.map((item) => `
        <button type="button" data-id="${escapeHtml(item.id)}">
          <strong>${escapeHtml(item.nome)}</strong>${subtitle(item) ? ` · ${escapeHtml(subtitle(item))}` : ''}
        </button>
      `).join('') || '<button type="button" disabled>Sem resultados</button>';
      results.classList.remove('hidden');
      results.querySelectorAll('button[data-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = rows.find((r) => r.id === btn.dataset.id);
          hidden.value = btn.dataset.id;
          picked.textContent = item ? `Seleccionado: ${item.nome}` : 'Seleccionado.';
          input.value = item ? item.nome : btn.textContent.trim();
          results.classList.add('hidden');
          clearFieldErrors(form);
        });
      });
    } catch (err) {
      showApiError(err);
    }
  }, 280));
}

boot();
