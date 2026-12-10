import { initAppShell, showApiError } from './layout.js';
import { http } from './api.js';
import { loadingHtml, emptyHtml } from './components.js';
import { escapeHtml, qs, formatDate, labelGravidade } from './utils.js';

const root = document.getElementById('relatorios-root');
let turmas = [];

async function boot() {
  const user = await initAppShell({
    page: 'relatorios',
    title: 'Relatórios',
    breadcrumbs: [{ label: 'Relatórios' }],
    access: 'reports',
  });
  if (!user) return;

  try {
    const t = await http.get('/api/turmas');
    turmas = t.data || [];
  } catch (err) {
    showApiError(err);
  }

  root.innerHTML = `
    <div class="filters">
      <div class="field">
        <label for="turmaId">Turma</label>
        <select id="turmaId">
          <option value="">Todas</option>
          ${turmas.map((t) => `<option value="${escapeHtml(t.id)}">${escapeHtml(t.nome)}</option>`).join('')}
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
        <button type="button" class="btn btn-primary" id="btn-run">Gerar</button>
      </div>
    </div>
    <div id="report-out">${loadingHtml('A carregar resumo…')}</div>
  `;

  document.getElementById('btn-run')?.addEventListener('click', load);
  await load();
}

async function load() {
  const out = document.getElementById('report-out');
  out.innerHTML = loadingHtml();
  const turmaId = document.getElementById('turmaId')?.value;
  const de = document.getElementById('de')?.value;
  const ate = document.getElementById('ate')?.value;

  try {
    const [summary, byClass, measures] = await Promise.all([
      http.get('/api/reports/summary'),
      http.get(`/api/reports/occurrences-by-class${qs({ de, ate })}`),
      http.get(`/api/reports/measures${qs({ turmaId })}`),
    ]);

    const s = summary.data || {};
    const oc = byClass.data || {};
    const m = measures.data || {};
    const grav = s.ocorrenciasPorGravidade || {};
    const gravTotal = Object.values(grav).reduce((a, b) => a + Number(b || 0), 0) || 1;

    out.innerHTML = `
      <div class="stat-grid">
        <div class="stat-card"><span class="stat-card__label">Alunos</span><span class="stat-card__value">${s.totalAlunos ?? '—'}</span></div>
        <div class="stat-card"><span class="stat-card__label">Ocorrências</span><span class="stat-card__value">${s.totalOcorrencias ?? '—'}</span></div>
        <div class="stat-card stat-card--warning"><span class="stat-card__label">Medidas por cumprir</span><span class="stat-card__value">${m.totais?.porCumprir ?? s.medidasPorCumprir ?? '—'}</span></div>
        <div class="stat-card stat-card--success"><span class="stat-card__label">Medidas cumpridas</span><span class="stat-card__value">${m.totais?.cumpridas ?? s.medidasCumpridas ?? '—'}</span></div>
      </div>

      <div class="panel-grid">
        <section class="card">
          <div class="card__header"><h2>Ocorrências por gravidade</h2></div>
          <div class="bar-chart">
            ${['leve', 'media', 'grave', 'muito_grave'].map((g) => {
              const n = Number(grav[g] || 0);
              const pct = Math.round((n / gravTotal) * 100);
              return `
                <div class="bar-row">
                  <span>${escapeHtml(labelGravidade(g))}</span>
                  <div class="bar-track"><div class="bar-fill bar-fill--${g}" style="width:${pct}%"></div></div>
                  <strong>${n}</strong>
                </div>`;
            }).join('')}
          </div>
        </section>

        <section class="card">
          <div class="card__header"><h2>Ocorrências por turma</h2></div>
          ${renderTurmaTable(oc.turmas || [])}
        </section>
      </div>

      <section class="card mt-2">
        <div class="card__header"><h2>Medidas por turma</h2></div>
        ${renderMeasuresByTurma(m.porTurma || [])}
      </section>

      <section class="card mt-2">
        <div class="card__header"><h2>Medidas vencidas</h2></div>
        ${renderVencidas(m.medidasVencidas || [])}
      </section>
    `;
  } catch (err) {
    showApiError(err);
    out.innerHTML = emptyHtml('Erro', err.message);
  }
}

function renderTurmaTable(rows) {
  if (!rows.length) return emptyHtml('Sem dados');
  return `
    <div class="table-wrap">
      <table class="data-table">
        <thead><tr><th>Turma</th><th>Alunos</th><th>Ocorrências</th></tr></thead>
        <tbody>
          ${rows.map((r) => `
            <tr>
              <td>${escapeHtml(r.nome || r.turmaNome || '—')}</td>
              <td>${r.totalAlunos ?? r.alunos ?? '—'}</td>
              <td>${r.totalOcorrencias ?? r.ocorrencias ?? '—'}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function renderMeasuresByTurma(rows) {
  if (!rows.length) return emptyHtml('Sem dados');
  return `
    <div class="table-wrap">
      <table class="data-table">
        <thead><tr><th>Turma</th><th>Por cumprir</th><th>Cumpridas</th></tr></thead>
        <tbody>
          ${rows.map((r) => `
            <tr>
              <td>${escapeHtml(r.nome || r.turmaNome || '—')}</td>
              <td>${r.porCumprir ?? '—'}</td>
              <td>${r.cumpridas ?? '—'}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function renderVencidas(rows) {
  if (!rows.length) return emptyHtml('Nenhuma medida vencida');
  return `
    <div class="table-wrap">
      <table class="data-table">
        <thead><tr><th>Aluno</th><th>Descrição</th><th>Prazo</th></tr></thead>
        <tbody>
          ${rows.map((m) => `
            <tr>
              <td>${escapeHtml(m.alunoNome || '—')}</td>
              <td>${escapeHtml(m.descricao)}</td>
              <td>${formatDate(m.prazo)}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

boot();
