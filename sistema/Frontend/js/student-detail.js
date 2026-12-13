import { initAppShell, setPageActions, showApiError, currentUser } from './layout.js';
import { http } from './api.js';
import { canWrite, canManageAcademic, canFollowUp } from './permissions.js';
import { loadingHtml, emptyHtml, toast } from './components.js';
import {
  escapeHtml, formatDate, formatDateTime, badgeGravidade, badgeMedida,
  badgeEstadoAluno, labelGenero, getQueryParam, initials,
} from './utils.js';

const root = document.getElementById('aluno-root');
const id = getQueryParam('id');

async function boot() {
  const user = await initAppShell({
    page: 'alunos',
    title: 'Detalhes do aluno',
    breadcrumbs: [{ label: 'Alunos', href: 'alunos.html' }, { label: 'Detalhes' }],
    access: 'read',
  });
  if (!user) return;

  if (!id) {
    root.innerHTML = emptyHtml('Aluno não indicado', 'Volte à lista e seleccione um aluno.');
    return;
  }

  root.innerHTML = loadingHtml();
  try {
    const [studentRes, historyRes] = await Promise.all([
      http.get(`/api/students/${id}`),
      http.get(`/api/students/${id}/history?ordem=desc`),
    ]);
    const aluno = studentRes.data;
    const hist = historyRes.data || {};

    const user = currentUser();
    const followUp = canFollowUp(user);
    const tabs = followUp
      ? ['pessoais', 'ocorrencias', 'medidas', 'encarregados', 'contactos', 'reunioes']
      : ['pessoais', 'ocorrencias', 'medidas'];
    const actions = [];
    if (canManageAcademic(user)) {
      actions.push(`<a class="btn btn-secondary" href="alunos.html?edit=${encodeURIComponent(id)}">Editar aluno</a>`);
    }
    if (canWrite(user)) {
      actions.push(`<a class="btn btn-secondary" href="ocorrencia-form.html?alunoId=${encodeURIComponent(id)}">Registar ocorrência</a>`);
    }
    if (actions.length) setPageActions(actions.join(''));

    const resumo = hist.resumo || {};
    document.querySelector('.page-header__title h1').textContent = aluno.nome;

    root.innerHTML = `
      <section class="card mb-2">
        <div style="display:flex;gap:1rem;align-items:center;flex-wrap:wrap">
          <span class="avatar-sm" style="width:56px;height:56px;font-size:1rem" aria-hidden="true">${escapeHtml(initials(aluno.nome))}</span>
          <div style="flex:1;min-width:200px">
            <h2 class="mb-1">${escapeHtml(aluno.nome)}</h2>
            <div class="chip-list">
              <span class="chip">Processo ${escapeHtml(aluno.numeroProcesso)}</span>
              <span class="chip">${escapeHtml(aluno.turmaNome || 'Sem turma')}</span>
              <span class="chip">${escapeHtml(aluno.turnoNome || '—')}</span>
              ${badgeEstadoAluno(aluno.estado)}
            </div>
          </div>
        </div>
      </section>

      <div class="stat-grid">
        <div class="stat-card"><span class="stat-card__label">Ocorrências</span><span class="stat-card__value">${resumo.totalOcorrencias ?? (hist.ocorrencias || []).length}</span></div>
        <div class="stat-card stat-card--danger"><span class="stat-card__label">Graves</span><span class="stat-card__value">${resumo.ocorrenciasGraves ?? 0}</span></div>
        <div class="stat-card stat-card--warning"><span class="stat-card__label">Medidas por cumprir</span><span class="stat-card__value">${resumo.medidasPorCumprir ?? 0}</span></div>
        <div class="stat-card stat-card--success"><span class="stat-card__label">Medidas cumpridas</span><span class="stat-card__value">${resumo.medidasCumpridas ?? 0}</span></div>
      </div>

      <div class="tabs" role="tablist">
        ${tabs.map((t, i) => `
          <button type="button" class="tab-btn ${i === 0 ? 'is-active' : ''}" role="tab" data-tab="${t}" aria-selected="${i === 0}">
            ${tabLabel(t)}
          </button>
        `).join('')}
      </div>

      <div class="tab-panel" data-panel="pessoais">
        <section class="card">
          <dl class="detail-grid">
            <div class="detail-item"><dt>Nome</dt><dd>${escapeHtml(aluno.nome)}</dd></div>
            <div class="detail-item"><dt>N.º processo</dt><dd>${escapeHtml(aluno.numeroProcesso)}</dd></div>
            <div class="detail-item"><dt>Data de nascimento</dt><dd>${formatDate(aluno.dataNascimento)}</dd></div>
            <div class="detail-item"><dt>Género</dt><dd>${escapeHtml(labelGenero(aluno.genero))}</dd></div>
            <div class="detail-item"><dt>Turma</dt><dd>${escapeHtml(aluno.turmaNome || '—')}</dd></div>
            <div class="detail-item"><dt>Turno</dt><dd>${escapeHtml(aluno.turnoNome || '—')}</dd></div>
            <div class="detail-item"><dt>Estado</dt><dd>${badgeEstadoAluno(aluno.estado)}</dd></div>
            <div class="detail-item"><dt>Data de registo</dt><dd>${formatDate(aluno.dataRegisto || aluno.createdAt)}</dd></div>
          </dl>
        </section>
      </div>

      <div class="tab-panel" data-panel="ocorrencias" hidden>
        <section class="card">${renderOccurrences(hist.ocorrencias || [])}</section>
      </div>
      <div class="tab-panel" data-panel="medidas" hidden>
        <section class="card">${renderMeasures(hist.medidas || [])}</section>
      </div>
      ${followUp ? `
      <div class="tab-panel" data-panel="encarregados" hidden>
        <section class="card">${renderGuardians(hist.encarregados || [])}</section>
      </div>
      <div class="tab-panel" data-panel="contactos" hidden>
        <section class="card">${renderContacts(hist.contactos || [])}</section>
      </div>
      <div class="tab-panel" data-panel="reunioes" hidden>
        <section class="card">${renderMeetings(hist.reunioes || [])}</section>
      </div>
      ` : ''}
    `;

    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach((b) => {
          b.classList.toggle('is-active', b === btn);
          b.setAttribute('aria-selected', b === btn ? 'true' : 'false');
        });
        document.querySelectorAll('.tab-panel').forEach((p) => {
          p.hidden = p.dataset.panel !== btn.dataset.tab;
        });
      });
    });
  } catch (err) {
    showApiError(err);
    root.innerHTML = emptyHtml('Erro', err.message);
  }
}

function tabLabel(t) {
  return {
    pessoais: 'Dados pessoais',
    ocorrencias: 'Ocorrências',
    medidas: 'Medidas',
    encarregados: 'Encarregados',
    contactos: 'Contactos',
    reunioes: 'Reuniões',
  }[t] || t;
}

function renderOccurrences(list) {
  if (!list.length) return emptyHtml('Sem ocorrências');
  const sorted = [...list].sort((a, b) => String(b.data).localeCompare(String(a.data)));
  return `
    <div class="timeline">
      ${sorted.map((o) => `
        <div class="timeline__item">
          <div class="timeline__date">${formatDate(o.data)} · ${badgeGravidade(o.gravidade)}</div>
          <div class="timeline__title"><a href="ocorrencia-detalhes.html?id=${encodeURIComponent(o.id)}">${escapeHtml(o.titulo)}</a></div>
          <div class="timeline__meta">${escapeHtml((o.descricao || '').slice(0, 140))}${(o.descricao || '').length > 140 ? '…' : ''}</div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderMeasures(list) {
  if (!list.length) return emptyHtml('Sem medidas');
  return `
    <div class="table-wrap">
      <table class="data-table">
        <thead><tr><th>Descrição</th><th>Prazo</th><th>Estado</th><th>Ocorrência</th></tr></thead>
        <tbody>
          ${list.map((m) => `
            <tr>
              <td>${escapeHtml(m.descricao)}</td>
              <td>${formatDate(m.prazo)}</td>
              <td>${badgeMedida(m)}</td>
              <td>${m.ocorrenciaId ? `<a href="ocorrencia-detalhes.html?id=${encodeURIComponent(m.ocorrenciaId)}">Ver</a>` : '—'}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function renderGuardians(list) {
  if (!list.length) return emptyHtml('Sem encarregados associados');
  return `
    <div class="table-wrap">
      <table class="data-table">
        <thead><tr><th>Nome</th><th>Parentesco</th><th>Contacto</th></tr></thead>
        <tbody>
          ${list.map((g) => `
            <tr>
              <td>${escapeHtml(g.nome)}</td>
              <td>${escapeHtml(g.parentesco || '—')}</td>
              <td>${escapeHtml(g.contacto || '—')}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function renderContacts(list) {
  if (!list.length) return emptyHtml('Sem contactos registados');
  return `
    <div class="table-wrap">
      <table class="data-table">
        <thead><tr><th>Data</th><th>Meio</th><th>Encarregado</th><th>Resumo</th></tr></thead>
        <tbody>
          ${list.map((c) => `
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
}

function renderMeetings(list) {
  if (!list.length) return emptyHtml('Sem reuniões');
  return `
    <div class="table-wrap">
      <table class="data-table">
        <thead><tr><th>Data</th><th>Objectivo</th><th>Estado</th></tr></thead>
        <tbody>
          ${list.map((m) => `
            <tr>
              <td>${formatDateTime(m.data)}</td>
              <td>${escapeHtml(m.objectivo)}</td>
              <td>${escapeHtml(m.estado)}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

boot();
