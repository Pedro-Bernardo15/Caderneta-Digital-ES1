import { initAppShell, showApiError } from './layout.js';
import { http } from './api.js';
import {
  toast, applyFieldErrors, clearFieldErrors, setButtonLoading,
} from './components.js';
import {
  escapeHtml, todayISO, getQueryParam, debounce, initials,
} from './utils.js';
import { GRAVIDADE_LABELS, ESTADO_ALUNO_LABELS } from './config.js';
import { icon } from './icons.js';

const form = document.getElementById('ocorrencia-form');
const selectedBox = document.getElementById('selected-students');
const searchInput = document.getElementById('student-search');
const searchResults = document.getElementById('student-results');
const witnessesBox = document.getElementById('witnesses-list');
const actorsBox = document.getElementById('actors-list');

const selectedStudents = new Map();
let witnesses = [];
let actors = [];

async function boot() {
  const user = await initAppShell({
    page: 'ocorrencias',
    title: 'Registar ocorrência',
    breadcrumbs: [
      { label: 'Ocorrências', href: 'ocorrencias.html' },
      { label: 'Novo registo' },
    ],
    access: 'write',
  });
  if (!user) return;

  form.data.value = todayISO();

  const preAluno = getQueryParam('alunoId');
  if (preAluno) {
    try {
      const res = await http.get(`/api/students/${preAluno}`);
      addStudent(res.data);
    } catch {
      toast('Não foi possível pré-carregar o aluno.', { type: 'warning' });
    }
  }

  searchInput?.addEventListener('input', debounce(async () => {
    const q = searchInput.value.trim();
    if (q.length < 2) {
      searchResults.innerHTML = '';
      searchResults.classList.add('hidden');
      return;
    }
    try {
      const res = await http.get(`/api/students?search=${encodeURIComponent(q)}&limit=8&estado=activo`);
      const rows = (res.data || []).filter((s) => !selectedStudents.has(s.id));
      if (!rows.length) {
        searchResults.innerHTML = '<button type="button" disabled>Sem resultados</button>';
        searchResults.classList.remove('hidden');
        return;
      }
      searchResults.innerHTML = rows.map((s) => `
        <button type="button" data-id="${escapeHtml(s.id)}">
          <strong>${escapeHtml(s.nome)}</strong> · ${escapeHtml(s.numeroProcesso)} · ${escapeHtml(s.turmaNome || '')}
        </button>
      `).join('');
      searchResults.classList.remove('hidden');
      searchResults.querySelectorAll('button[data-id]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const student = rows.find((r) => r.id === btn.dataset.id);
          if (student) addStudent(student);
          searchInput.value = '';
          searchResults.innerHTML = '';
          searchResults.classList.add('hidden');
        });
      });
    } catch (err) {
      showApiError(err);
    }
  }, 280));

  document.getElementById('btn-add-witness')?.addEventListener('click', () => {
    witnesses.push({ nome: '', papel: '', observacoes: '' });
    renderPeople(witnessesBox, witnesses, 'witness');
  });
  document.getElementById('btn-add-actor')?.addEventListener('click', () => {
    actors.push({ nome: '', papel: '', observacoes: '' });
    renderPeople(actorsBox, actors, 'actor');
  });

  form.addEventListener('submit', onSubmit);
}

function addStudent(student) {
  // Alunos inactivos ou transferidos já não frequentam a escola: o histórico
  // mantém-se, mas não podem entrar em novas ocorrências.
  if (student.estado && student.estado !== 'activo') {
    const estado = ESTADO_ALUNO_LABELS[student.estado] || student.estado;
    toast(`O aluno ${student.nome} está ${estado.toLowerCase()} e não pode ser associado a novas ocorrências.`, { type: 'error' });
    return;
  }
  selectedStudents.set(student.id, student);
  renderSelected();
}

function renderSelected() {
  if (!selectedStudents.size) {
    selectedBox.innerHTML = '<p class="text-muted mb-0">Nenhum aluno seleccionado.</p>';
    return;
  }
  selectedBox.innerHTML = `<div class="chip-list">${[...selectedStudents.values()].map((s) => `
    <span class="chip">
      ${escapeHtml(s.nome)} (${escapeHtml(s.numeroProcesso)})
      <button type="button" data-remove="${escapeHtml(s.id)}" title="Remover ${escapeHtml(s.nome)}" aria-label="Remover ${escapeHtml(s.nome)}">${icon('close')}</button>
    </span>
  `).join('')}</div>`;
  selectedBox.querySelectorAll('[data-remove]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedStudents.delete(btn.dataset.remove);
      renderSelected();
    });
  });
}

function renderPeople(container, list, kind) {
  if (!list.length) {
    container.innerHTML = `<p class="text-muted">Nenhum ${kind === 'witness' ? 'testemunha' : 'interveniente'} adicionado.</p>`;
    return;
  }
  container.innerHTML = list.map((item, idx) => `
    <div class="form-grid mb-2" data-idx="${idx}">
      <div class="field">
        <label>Nome</label>
        <input data-field="nome" value="${escapeHtml(item.nome)}" />
      </div>
      <div class="field">
        <label>Papel na ocorrência</label>
        <input data-field="papel" value="${escapeHtml(item.papel)}" />
      </div>
      <div class="field full">
        <label>Observações</label>
        <input data-field="observacoes" value="${escapeHtml(item.observacoes)}" />
      </div>
      <div class="full">
        <button type="button" class="btn btn-ghost btn-sm" data-remove-idx="${idx}">Remover</button>
      </div>
    </div>
  `).join('');

  container.querySelectorAll('[data-field]').forEach((input) => {
    input.addEventListener('input', () => {
      const wrap = input.closest('[data-idx]');
      const i = Number(wrap.dataset.idx);
      list[i][input.dataset.field] = input.value;
    });
  });
  container.querySelectorAll('[data-remove-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      list.splice(Number(btn.dataset.removeIdx), 1);
      renderPeople(container, list, kind);
    });
  });
}

/**
 * O modelo de dados guarda testemunhas e intervenientes como texto livre
 * (RN08). O formulário recolhe nome, papel e observações; juntamos tudo numa
 * única linha com o limite aceite pelo backend (200 caracteres).
 */
function formatPerson(person) {
  return [person.nome, person.papel, person.observacoes]
    .map((value) => value.trim())
    .filter(Boolean)
    .join(' — ')
    .slice(0, 200);
}

async function onSubmit(e) {
  e.preventDefault();
  clearFieldErrors(form);
  const errors = [];

  const titulo = form.titulo.value.trim();
  const data = form.data.value;
  const gravidade = form.gravidade.value;
  const descricao = form.descricao.value.trim();

  if (!titulo) errors.push({ field: 'titulo', message: 'Indique um título.' });
  if (!data) errors.push({ field: 'data', message: 'Indique a data.' });
  if (!gravidade) errors.push({ field: 'gravidade', message: 'Seleccione a gravidade.' });
  if (!descricao) errors.push({ field: 'descricao', message: 'Descreva a ocorrência.' });
  if (!selectedStudents.size) {
    toast('Associe pelo menos um aluno à ocorrência.', { type: 'error' });
    errors.push({ field: 'alunos', message: 'Seleccione pelo menos um aluno.' });
  }

  if (errors.length) {
    applyFieldErrors(form, errors);
    return;
  }

  const body = {
    titulo,
    data,
    gravidade,
    descricao,
    alunoIds: [...selectedStudents.keys()],
    testemunhas: witnesses.filter((w) => w.nome.trim()).map(formatPerson),
    intervenientes: actors.filter((w) => w.nome.trim()).map(formatPerson),
  };

  const btn = form.querySelector('[type="submit"]');
  setButtonLoading(btn, true, 'A guardar…');
  try {
    const res = await http.post('/api/occurrences', body);
    toast('Ocorrência registada com sucesso.', { type: 'success' });
    const id = res.data?.id;
    window.location.href = id ? `ocorrencia-detalhes.html?id=${encodeURIComponent(id)}` : 'ocorrencias.html';
  } catch (err) {
    showApiError(err);
    if (err.errors?.length) applyFieldErrors(form, err.errors);
  } finally {
    setButtonLoading(btn, false);
  }
}

boot();
renderSelected();
renderPeople(witnessesBox, witnesses, 'witness');
renderPeople(actorsBox, actors, 'actor');
