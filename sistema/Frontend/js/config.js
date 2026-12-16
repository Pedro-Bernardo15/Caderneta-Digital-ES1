/** Configuração central do frontend.
 * - Local (localhost): chama o backend na porta 3000.
 * - Publicado (Vercel): usa caminho relativo /api/... e o vercel.json reencaminha para o backend.
 */
export const API_BASE =
  window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
    ? 'http://localhost:3000'
    : '';

export const APP_NAME = 'Caderneta Digital';

export const ROLES = Object.freeze({
  COORDENADOR: 'coordenador',
  DIRECAO: 'direcao',
  FUNCIONARIO: 'funcionario',
});

export const ROLE_LABELS = Object.freeze({
  coordenador: 'Coordenador de Turno',
  direcao: 'Direcção',
  funcionario: 'Funcionário',
});

export const GRAVIDADE_LABELS = Object.freeze({
  leve: 'Leve',
  media: 'Média',
  grave: 'Grave',
  muito_grave: 'Muito grave',
});

export const GENERO_LABELS = Object.freeze({
  masculino: 'Masculino',
  feminino: 'Feminino',
  outro: 'Outro',
});

export const ESTADO_ALUNO_LABELS = Object.freeze({
  activo: 'Activo',
  inactivo: 'Inactivo',
  transferido: 'Transferido',
});

export const SITUACAO_LABELS = Object.freeze({
  no_prazo: 'No prazo',
  proxima_do_prazo: 'Prazo próximo',
  vencida: 'Prazo vencido',
  cumprida: 'Cumprida',
});

export const PAGE_SIZE = 20;
