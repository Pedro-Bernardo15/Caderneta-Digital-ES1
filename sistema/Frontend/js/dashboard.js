import { initAppShell, showApiError } from './layout.js';
import { http } from './api.js';
import { loadingHtml, emptyHtml } from './components.js';
import {
  escapeHtml, formatDate, badgeGravidade, badgeMedida, labelGravidade, qs,
} from './utils.js';
import { canSeeReports } from './permissions.js';

const root = document.getElementById('dashboard-root');

async function load() {
  const user = await initAppShell({
    page: 'dashboard',
    title: 'Dashboard',
    breadcrumbs: [{ label: 'Dashboard' }],
    access: 'read',
  });
  if (!user) return;

  root.innerHTML = loadingHtml('A carregar indicadores…');

  try {
    const [students, turmas, occurrences, measures, summary] = await Promise.all([
      http.get('/api/students?limit=1'),
      http.get('/api/turmas'),
      http.get('/api/occurrences?limit=8'),
      http.get('/api/measures?limit=50'),
      canSeeReports(user)
        ? http.get('/api/reports/summary').catch(() => null)
        : Promise.resolve(null),
    ]);

    const totalAlunos = summary?.data?.totalAlunos ?? students.meta?.total ?? students.data?.length ?? 0;
    const totalTurmas = summary?.data?.totalTurmas ?? (Array.isArray(turmas.data) ? turmas.data.length : 0);
    const totalOcorrencias = summary?.data?.totalOcorrencias ?? occurrences.meta?.total ?? 0;
    const graves = summary?.data?.ocorrenciasGraves
      ?? (occurrences.data || []).filter((o) => o.gravidade === 'grave' || o.gravidade === 'muito_grave').length;

    const medidas = measures.data || [];
    const porCumprir = summary?.data?.medidasPorCumprir
      ?? medidas.filter((m) => m.estado === 'Por cumprir').length;
    const cumpridas = summary?.data?.medidasCumpridas
      ?? medidas.filter((m) => m.estado === 'Cumprida').length;
    const proximas = medidas.filter((m) => m.situacao === 'proxima_do_prazo');
    const vencidas = medidas.filter((m) => m.situacao === 'vencida');

    // Distribuição por gravidade (amostra da listagem + summary se existir)
    const dist = summary?.data?.ocorrenciasPorGravidade || {};
    if (!Object.keys(dist).length) {
      (occurrences.data || []).forEach((o) => {
        dist[o.gravidade] = (dist[o.gravidade] || 0) + 1;
      });
    }
    const distTotal = Object.values(dist).reduce((a, b) => a + b, 0) || 1;

    root.innerHTML = `
      <div class="stat-grid">
        <div class="stat-card"><span class="stat-card__label">Alunos</span><span class="stat-card__value">${totalAlunos}</span></div>
        <div class="stat-card"><span class="stat-card__label">Turmas</span><span class="stat-card__value">${totalTurmas}</span></div>
        <div class="stat-card stat-card--info"><span class="stat-card__label">Ocorrências</span><span class="stat-card__value">${totalOcorrencias}</span></div>
        <div class="stat-card stat-card--danger"><span class="stat-card__label">Ocorrências graves</span><span class="stat-card__value">${graves}</span></div>
        <div class="stat-card stat-card--warning"><span class="stat-card__label">Medidas por cumprir</span><span class="stat-card__value">${porCumprir}</span></div>
        <div class="stat-card stat-card--success"><span class="stat-card__label">Medidas cumpridas</span><span class="stat-card__value">${cumpridas}</span></div>
      </div>

      <div class="panel-grid">
        <section class="card">
          <div class="card__header">
            <h2>Ocorrências recentes</h2>
            <a class="btn btn-ghost btn-sm" href="ocorrencias.html">Ver todas</a>
          </div>
          ${renderOccurrences(occurrences.data || [])}
        </section>

        <section class="card">
          <div class="card__header"><h2>Distribuição por gravidade</h2></div>
          <div class="bar-chart">
            ${['leve', 'media', 'grave', 'muito_grave'].map((g) => {
              const n = dist[g] || 0;
              const pct = Math.round((n / distTotal) * 100);
              return `
                <div class="bar-row">
                  <span>${escapeHtml(labelGravidade(g))}</span>
                  <div class="bar-track"><div class="bar-fill bar-fill--${g}" style="width:${pct}%"></div></div>
                  <strong>${n}</strong>
                </div>
              `;
            }).join('')}
          </div>
        </section>

        <section class="card">
          <div class="card__header">
            <h2>Medidas próximas do prazo</h2>
            <a class="btn btn-ghost btn-sm" href="medidas.html${qs({ situacao: 'proxima_do_prazo' })}">Filtrar</a>
          </div>
          ${renderMeasures(proximas)}
        </section>

        <section class="card">
          <div class="card__header">
            <h2>Medidas vencidas</h2>
            <a class="btn btn-ghost btn-sm" href="medidas.html${qs({ situacao: 'vencida' })}">Filtrar</a>
          </div>
          ${renderMeasures(vencidas)}
        </section>
      </div>
    `;
  } catch (err) {
    showApiError(err);
    root.innerHTML = emptyHtml('Erro ao carregar', err.message);
  }
}

function renderOccurrences(list) {
  if (!list.length) return emptyHtml('Sem ocorrências', 'Ainda não há ocorrências registadas.');
  return `
    <div class="table-wrap">
      <table class="data-table">
        <thead><tr><th>Título</th><th>Data</th><th>Gravidade</th><th><span class="sr-only">Acções</span></th></tr></thead>
        <tbody>
          ${list.slice(0, 6).map((o) => `
            <tr>
              <td>${escapeHtml(o.titulo)}</td>
              <td>${formatDate(o.data)}</td>
              <td>${badgeGravidade(o.gravidade)}</td>
              <td><a class="btn btn-ghost btn-sm" href="ocorrencia-detalhes.html?id=${encodeURIComponent(o.id)}">Ver</a></td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function renderMeasures(list) {
  if (!list.length) return emptyHtml('Nenhuma medida', 'Não há medidas nesta categoria.');
  return `
    <div class="table-wrap">
      <table class="data-table">
        <thead><tr><th>Aluno</th><th>Prazo</th><th>Estado</th></tr></thead>
        <tbody>
          ${list.slice(0, 6).map((m) => `
            <tr>
              <td>${escapeHtml(m.alunoNome || '—')}</td>
              <td>${formatDate(m.prazo)}</td>
              <td>${badgeMedida(m)}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

load();
