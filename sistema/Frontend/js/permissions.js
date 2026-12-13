import { ROLES } from './config.js';

const { COORDENADOR, DIRECAO, FUNCIONARIO } = ROLES;

/** Espelha a matriz ACCESS do backend. */
export const ACCESS = Object.freeze({
  authenticated: [COORDENADOR, DIRECAO, FUNCIONARIO],
  read: [COORDENADOR, DIRECAO, FUNCIONARIO],
  write: [COORDENADOR, FUNCIONARIO],
  coordinatorOnly: [COORDENADOR],
  followUp: [COORDENADOR, DIRECAO],
  reports: [COORDENADOR, DIRECAO],
});

export function can(user, accessKey) {
  if (!user?.role) return false;
  const list = ACCESS[accessKey];
  return Array.isArray(list) && list.includes(user.role);
}

/** Registo diário: ocorrências e medidas (Coordenador e Funcionário). */
export function canWrite(user) {
  return can(user, 'write');
}

/** Estrutura académica, turmas e alunos: apenas o Coordenador. */
export function canManageAcademic(user) {
  return can(user, 'coordinatorOnly');
}

export function canManageUsers(user) {
  return can(user, 'coordinatorOnly');
}

export function canSeeReports(user) {
  return can(user, 'reports');
}

/** Acompanhamento do aluno (encarregados, contactos e reuniões). */
export function canFollowUp(user) {
  return can(user, 'followUp');
}

export function canManageGuardians(user) {
  return can(user, 'coordinatorOnly');
}

/**
 * Itens de navegação com permissões.
 * `access`: chave ACCESS ou função (user) => boolean
 */
export const NAV_ITEMS = [
  {
    section: 'Principal',
    items: [
      { id: 'dashboard', label: 'Dashboard', href: 'dashboard.html', access: 'read', icon: 'dashboard' },
    ],
  },
  {
    section: 'Escolar',
    items: [
      { id: 'turmas', label: 'Turmas', href: 'turmas.html', access: 'read', icon: 'classes' },
      { id: 'alunos', label: 'Alunos', href: 'alunos.html', access: 'read', icon: 'students' },
      { id: 'ocorrencias', label: 'Ocorrências', href: 'ocorrencias.html', access: 'read', icon: 'alert' },
      { id: 'medidas', label: 'Medidas', href: 'medidas.html', access: 'read', icon: 'measure' },
    ],
  },
  {
    section: 'Acompanhamento',
    items: [
      { id: 'encarregados', label: 'Encarregados', href: 'encarregados.html', access: 'followUp', icon: 'guardian' },
      { id: 'contactos', label: 'Contactos', href: 'contactos.html', access: 'followUp', icon: 'contact' },
      { id: 'reunioes', label: 'Reuniões', href: 'reunioes.html', access: 'followUp', icon: 'meeting' },
      { id: 'notificacoes', label: 'Notificações', href: 'notificacoes.html', access: 'read', icon: 'bell' },
    ],
  },
  {
    section: 'Gestão',
    items: [
      { id: 'relatorios', label: 'Relatórios', href: 'relatorios.html', access: 'reports', icon: 'report' },
      { id: 'utilizadores', label: 'Utilizadores', href: 'utilizadores.html', access: 'coordinatorOnly', icon: 'users' },
      { id: 'perfil', label: 'Perfil', href: 'perfil.html', access: 'authenticated', icon: 'profile' },
    ],
  },
];

export function visibleNav(user) {
  return NAV_ITEMS.map((section) => ({
    ...section,
    items: section.items.filter((item) => {
      if (typeof item.access === 'function') return item.access(user);
      return can(user, item.access);
    }),
  })).filter((s) => s.items.length > 0);
}

/** Verifica se o utilizador pode aceder à página actual; redirecciona se não. */
export function guardPage(user, accessKey) {
  if (can(user, accessKey)) return true;
  window.location.href = 'dashboard.html';
  return false;
}
