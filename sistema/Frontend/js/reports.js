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
        <label for="de">De (ocorrências)</label>
        <input id="de" type="date" />
      </div>
      <div class="field">
        <label for="ate">Até (ocorrências)</label>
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
      <div class="alert alert-info mb-2">
        <strong>Como ler este relatório.</strong> Os indicadores no topo são totais gerais da instituição.
        Os quadros abaixo desagregam por turma: uma ocorrência com alunos de várias turmas conta em cada
        turma envolvida, mas só uma vez no total geral. As datas aplicam-se apenas ao quadro
        <em>Ocorrências por turma</em>; as medidas mostram a situação actual.
      </div>

      <div class="stat-grid">
        <div class="stat-card"><span class="stat-card__label">Alunos registados</span><span class="stat-card__value">${s.totalAlunos ?? '—'}</span></div>
        <div class="stat-card"><span class="stat-card__label">Ocorrências registadas</span><span class="stat-card__value">${s.totalOcorrencias ?? '—'}</span></div>
        <div class="stat-card stat-card--warning"><span class="stat-card__label">Medidas por cumprir</span><span class="stat-card__value">${m.totais?.porCumprir ?? s.medidasPorCumprir ?? '—'}</span></div>
        <div class="stat-card stat-card--success"><span class="stat-card__label">Medidas cumpridas</span><span class="stat-card__value">${m.totais?.cumpridas ?? s.medidasCumpridas ?? '—'}</span></div>
      </div>

      <div class="panel-grid">
        <section class="card">
          <div class="card__header"><h2>Ocorrências por gravidade</h2></div>
          <p class="text-muted" style="margin-top:-0.5rem">Distribuição de todas as ocorrências registadas, por nível de gravidade.</p>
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
          <p class="text-muted" style="margin-top:-0.5rem">
            <strong>Alunos</strong> = alunos actualmente inscritos na turma.
            <strong>Ocorrências</strong> = ocorrências que envolvem pelo menos um aluno dessa turma.
          </p>
          ${renderTurmaTable(oc.turmas || [], oc.totais || {})}
        </section>
      </div>

      <section class="card mt-2">
        <div class="card__header"><h2>Medidas por turma</h2></div>
        <p class="text-muted" style="margin-top:-0.5rem">
          Medidas actualmente registadas para alunos de cada turma, independentemente do período escolhido.
          <strong>Por cumprir</strong> + <strong>Cumpridas</strong> = <strong>Total</strong>.
        </p>
        ${renderMeasuresByTurma(m.porTurma || [], m.totais || {})}
      </section>

      <section class="card mt-2">
        <div class="card__header"><h2>Medidas vencidas (${(m.medidasVencidas || []).length})</h2></div>
        <p class="text-muted" style="margin-top:-0.5rem">
          Medidas ainda por cumprir cujo prazo já passou. Ordenadas pelo prazo mais antigo.
        </p>
        ${renderVencidas(m.medidasVencidas || [])}
      </section>

      <p class="text-muted mt-2" style="font-size:0.85rem">Relatório gerado em ${formatDate(s.geradoEm)}.</p>
    `;
  } catch (err) {
    showApiError(err);
    out.innerHTML = emptyHtml('Erro', err.message);
  }
}

function renderTurmaTable(rows, totals = {}) {
  if (!rows.length) return emptyHtml('Sem dados');
  return `
    <div class="table-wrap">
      <table class="data-table">
        <thead><tr><th>Turma</th><th>Alunos</th><th>Ocorrências</th></tr></thead>
        <tbody>
          ${rows.map((r) => `
            <tr>
              <td>${escapeHtml(r.turma || '—')}</td>
              <td>${r.totalAlunos ?? '—'}</td>
              <td>${r.totalOcorrencias ?? '—'}</td>
            </tr>
          `).join('')}
        </tbody>
        <tfoot>
          <tr>
            <th>Total (${totals.totalTurmas ?? rows.length} turmas)</th>
            <th>${totals.totalAlunos ?? '—'}</th>
            <th>${totals.totalOcorrencias ?? '—'}</th>
          </tr>
        </tfoot>
      </table>
    </div>
  `;
}

function renderMeasuresByTurma(rows, totals = {}) {
  if (!rows.length) return emptyHtml('Sem dados');
  return `
    <div class="table-wrap">
      <table class="data-table">
        <thead><tr><th>Turma</th><th>Por cumprir</th><th>Cumpridas</th><th>Total</th></tr></thead>
        <tbody>
          ${rows.map((r) => `
            <tr>
              <td>${escapeHtml(r.turma || '—')}</td>
              <td>${r.porCumprir ?? '—'}</td>
              <td>${r.cumpridas ?? '—'}</td>
              <td>${r.total ?? '—'}</td>
            </tr>
          `).join('')}
        </tbody>
        <tfoot>
          <tr>
            <th>Total</th>
            <th>${totals.porCumprir ?? '—'}</th>
            <th>${totals.cumpridas ?? '—'}</th>
            <th>${totals.total ?? '—'}</th>
          </tr>
        </tfoot>
      </table>
    </div>
  `;
}

function renderVencidas(rows) {
  if (!rows.length) return emptyHtml('Nenhuma medida vencida');
  return `
    <div class="table-wrap">
      <table class="data-table">
        <thead><tr><th>Aluno</th><th>Turma</th><th>Descrição</th><th>Prazo</th></tr></thead>
        <tbody>
          ${rows.map((m) => `
            <tr>
              <td>${escapeHtml(m.alunoNome || '—')}</td>
              <td>${escapeHtml(m.turmaNome || '—')}</td>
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
