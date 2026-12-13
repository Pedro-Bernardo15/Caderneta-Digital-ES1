import { initAppShell, setPageActions, showApiError, currentUser } from './layout.js';
import { http } from './api.js';
import { canWrite } from './permissions.js';
import {
  loadingHtml, emptyHtml, openModal, toast, applyFieldErrors, clearFieldErrors,
  setButtonLoading, personCell,
} from './components.js';
import {
  escapeHtml, formatDate, badgeGravidade, badgeMedida, getQueryParam,
} from './utils.js';
import { icon } from './icons.js';

const root = document.getElementById('ocorrencia-root');
const id = getQueryParam('id');
let occurrence = null;

async function boot() {
  const user = await initAppShell({
    page: 'ocorrencias',
    title: 'Detalhes da ocorrência',
    breadcrumbs: [
      { label: 'Ocorrências', href: 'ocorrencias.html' },
      { label: 'Detalhes' },
    ],
    access: 'read',
  });
  if (!user) return;

  if (!id) {
    root.innerHTML = emptyHtml('Ocorrência não indicada');
    return;
  }

  await load();
}

async function load() {
  root.innerHTML = loadingHtml();
  try {
    const res = await http.get(`/api/occurrences/${id}`);
    occurrence = res.data;
    document.querySelector('.page-header__title h1').textContent = occurrence.titulo;

    if (canWrite(currentUser())) {
      setPageActions(`
        <button type="button" class="btn btn-primary" id="btn-add-measure">${icon('plus')} Registar medida</button>
      `);
      document.getElementById('btn-add-measure')?.addEventListener('click', openMeasureForm);
    }

    const alunos = occurrence.alunos || [];
    const medidas = occurrence.medidas || [];

    root.innerHTML = `
      <section class="card mb-2">
        <div class="chip-list mb-2">
          ${badgeGravidade(occurrence.gravidade)}
          <span class="chip">${formatDate(occurrence.data)}</span>
        </div>
        <dl class="detail-grid mb-2">
          <div class="detail-item"><dt>Título</dt><dd>${escapeHtml(occurrence.titulo)}</dd></div>
          <div class="detail-item"><dt>Data</dt><dd>${formatDate(occurrence.data)}</dd></div>
          <div class="detail-item"><dt>Responsável</dt><dd>${escapeHtml(occurrence.responsavelNome || occurrence.createdByNome || '—')}</dd></div>
          <div class="detail-item"><dt>Total de medidas</dt><dd>${medidas.length}</dd></div>
        </dl>
        <h2>Descrição</h2>
        <p style="white-space:pre-wrap">${escapeHtml(occurrence.descricao)}</p>
      </section>

      <div class="panel-grid">
        <section class="card">
          <div class="card__header"><h2>Alunos envolvidos</h2></div>
          ${alunos.length ? `
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>Aluno</th><th>Processo</th><th><span class="sr-only">Acções</span></th></tr></thead>
                <tbody>
                  ${alunos.map((a) => `
                    <tr>
                      <td>${personCell(a.nome)}</td>
                      <td>${escapeHtml(a.numeroProcesso || '—')}</td>
                      <td><a href="aluno-detalhes.html?id=${encodeURIComponent(a.id)}">Ficha</a></td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          ` : emptyHtml('Sem alunos')}
        </section>

        <section class="card">
          <div class="card__header"><h2>Testemunhas</h2></div>
          ${renderPeople(occurrence.testemunhas)}
          <div class="card__header mt-2"><h2>Intervenientes</h2></div>
          ${renderPeople(occurrence.intervenientes)}
        </section>
      </div>

      <section class="card mt-2">
        <div class="card__header"><h2>Medidas associadas</h2></div>
        ${medidas.length ? `
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Aluno</th><th>Descrição</th><th>Prazo</th><th>Estado</th></tr></thead>
              <tbody>
                ${medidas.map((m) => `
                  <tr>
                    <td>${escapeHtml(m.alunoNome || '—')}</td>
                    <td>${escapeHtml(m.descricao)}</td>
                    <td>${formatDate(m.prazo)}</td>
                    <td>${badgeMedida(m)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        ` : emptyHtml('Sem medidas', 'Utilize "Registar medida" para criar uma.')}
      </section>
    `;
  } catch (err) {
    showApiError(err);
    root.innerHTML = emptyHtml('Erro', err.message);
  }
}

function renderPeople(list) {
  if (!list?.length) return '<p class="text-muted">Nenhum registo.</p>';
  return `
    <ul style="margin:0;padding-left:1.1rem">
      ${list.map((p) => {
        // Registos antigos podem ter sido gravados como texto; os novos também
        // são texto (RN08), mas aceitamos objectos por compatibilidade.
        const text = typeof p === 'string'
          ? p
          : [p.nome, p.papel, p.observacoes].filter(Boolean).join(' — ');
        return `<li>${escapeHtml(text)}</li>`;
      }).join('')}
    </ul>
  `;
}

function openMeasureForm() {
  const alunos = occurrence.alunos || [];
  const modal = openModal({
    title: 'Registar medida',
    contentHtml: `
      <form id="form-measure">
        <div class="field mb-2">
          <label for="alunoId">Aluno envolvido</label>
          <select id="alunoId" name="alunoId" required>
            <option value="">Seleccione…</option>
            ${alunos.map((a) => `<option value="${escapeHtml(a.id)}">${escapeHtml(a.nome)}</option>`).join('')}
          </select>
          <span class="error-msg"></span>
        </div>
        <div class="field mb-2">
          <label for="descricao">Descrição da medida</label>
          <textarea id="descricao" name="descricao" required></textarea>
          <span class="error-msg"></span>
        </div>
        <div class="field mb-2">
          <label for="prazo">Prazo</label>
          <input id="prazo" name="prazo" type="date" required />
          <span class="error-msg"></span>
        </div>
        <p class="text-muted mb-0" style="font-size:0.85rem">O estado inicial será automaticamente <strong>Por cumprir</strong>.</p>
      </form>
    `,
    footerHtml: `
      <button type="button" class="btn btn-secondary" data-close-modal>Cancelar</button>
      <button type="button" class="btn btn-primary" id="save-measure">Guardar</button>
    `,
  });

  modal.el.querySelector('[data-close-modal]')?.addEventListener('click', modal.close);
  modal.el.querySelector('#save-measure')?.addEventListener('click', async () => {
    const form = modal.el.querySelector('#form-measure');
    const btn = modal.el.querySelector('#save-measure');
    clearFieldErrors(form);
    setButtonLoading(btn, true, 'A guardar…');
    try {
      await http.post('/api/measures', {
        ocorrenciaId: occurrence.id,
        alunoId: form.alunoId.value,
        descricao: form.descricao.value.trim(),
        prazo: form.prazo.value,
      });
      toast('Medida registada.', { type: 'success' });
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
