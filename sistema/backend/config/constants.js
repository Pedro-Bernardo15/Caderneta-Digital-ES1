'use strict';

/** Perfis de utilizador permitidos (RN04, RN05, RN06). */
const ROLES = Object.freeze({
  COORDENADOR: 'coordenador',
  DIRECAO: 'direcao',
  FUNCIONARIO: 'funcionario',
});
const ROLE_VALUES = Object.freeze(Object.values(ROLES));

const GRAVIDADES = Object.freeze(['leve', 'media', 'grave', 'muito_grave']);
const GENEROS = Object.freeze(['masculino', 'feminino', 'outro']);
const ESTADOS_ALUNO = Object.freeze(['activo', 'inactivo', 'transferido']);

/** Estados permitidos para uma medida (RN03). */
const MEASURE_STATUS = Object.freeze({ PENDING: 'Por cumprir', DONE: 'Cumprida' });
const MEASURE_STATUS_VALUES = Object.freeze(Object.values(MEASURE_STATUS));

/** Situação calculada (não persistida) de uma medida face ao prazo. */
const MEASURE_SITUATIONS = Object.freeze({
  DONE: 'cumprida',
  OVERDUE: 'vencida',
  DUE_SOON: 'proxima_do_prazo',
  ON_TIME: 'no_prazo',
});

const MEETING_STATUS = Object.freeze({
  SCHEDULED: 'Agendada',
  DONE: 'Realizada',
  CANCELLED: 'Cancelada',
});
const MEETING_STATUS_VALUES = Object.freeze(Object.values(MEETING_STATUS));

const CONTACT_CHANNELS = Object.freeze([
  'telefone', 'sms', 'whatsapp', 'email', 'presencial', 'carta', 'outro',
]);

const NOTIFICATION_TYPES = Object.freeze({ REMINDER: 'lembrete', OVERDUE: 'vencida' });

/** Colecções persistidas em data/database.json. */
const COLLECTIONS = Object.freeze([
  'users', 'shifts', 'courses', 'classes', 'turmas', 'students',
  'occurrences', 'measures', 'guardians', 'studentGuardians',
  'contacts', 'meetings', 'notifications', 'sessions',
]);

module.exports = {
  ROLES, ROLE_VALUES, GRAVIDADES, GENEROS, ESTADOS_ALUNO,
  MEASURE_STATUS, MEASURE_STATUS_VALUES, MEASURE_SITUATIONS,
  MEETING_STATUS, MEETING_STATUS_VALUES, CONTACT_CHANNELS,
  NOTIFICATION_TYPES, COLLECTIONS,
};
