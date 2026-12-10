'use strict';

const {
  ROLES, MEASURE_STATUS, MEASURE_SITUATIONS, NOTIFICATION_TYPES,
} = require('../config/constants');
const { NotFoundError, ValidationError } = require('../utils/errors');
const { newId } = require('../utils/ids');
const { paginate } = require('../utils/pagination');

const shorten = (text, max = 80) => (text.length > max ? `${text.slice(0, max - 1)}…` : text);

/**
 * Notificações internas e verificação de prazos.
 *
 * `checkDeadlines()` é o que o actor "Tempo" acciona (agendador periódico ou
 * endpoint manual). Funciona só localmente: as notificações ficam guardadas no
 * JSON e não há envio por SMS ou email.
 */
function createNotificationService({ db, clock, presenters }) {
  const notifications = db.collection('notifications');
  const measures = db.collection('measures');
  const students = db.collection('students');
  const users = db.collection('users');

  const dedupeKey = (userId, measureId, type) => `${userId}|${measureId}|${type}`;

  /** Destinatários: quem registou a medida (se pode agir sobre ela) e os coordenadores activos. */
  function recipientsFor(measure, coordinators) {
    const recipients = new Map(coordinators.map((u) => [u.id, u]));
    const creator = users.findById(measure.createdBy);
    if (creator && creator.activo && creator.role !== ROLES.DIRECAO) recipients.set(creator.id, creator);
    return [...recipients.values()];
  }

  function buildMessage(measure, type, daysLeft) {
    const student = students.findById(measure.alunoId);
    const subject = `A medida "${shorten(measure.descricao)}" aplicada a ${student ? student.nome : 'aluno desconhecido'}`;
    if (type === NOTIFICATION_TYPES.OVERDUE) {
      return `${subject} está vencida desde ${measure.prazo} (${Math.abs(daysLeft)} dia(s) de atraso).`;
    }
    return daysLeft === 0
      ? `${subject} termina hoje (${measure.prazo}).`
      : `${subject} termina em ${daysLeft} dia(s) (prazo: ${measure.prazo}).`;
  }

  /**
   * Gera lembretes (próximas do prazo) e avisos de vencimento. Medidas
   * cumpridas são ignoradas. Cada combinação (utilizador, medida, tipo) só
   * gera uma notificação, pelo que repetir a verificação não duplica nada.
   */
  function checkDeadlines() {
    const todayStr = presenters.today();
    const summary = {
      verificadas: 0, lembretesCriados: 0, vencidasCriadas: 0, ignoradasCumpridas: 0,
    };

    const existing = new Set(notifications.all().map((n) => dedupeKey(n.utilizadorId, n.medidaId, n.tipo)));
    const coordinators = users.filter((u) => u.activo && u.role === ROLES.COORDENADOR);
    const pending = [];

    for (const measure of measures.all()) {
      if (measure.estado === MEASURE_STATUS.DONE) {
        summary.ignoradasCumpridas += 1;
        continue;
      }
      summary.verificadas += 1;

      const { situacao, diasRestantes } = presenters.measureSituation(measure, todayStr);
      let type = null;
      if (situacao === MEASURE_SITUATIONS.OVERDUE) type = NOTIFICATION_TYPES.OVERDUE;
      else if (situacao === MEASURE_SITUATIONS.DUE_SOON) type = NOTIFICATION_TYPES.REMINDER;
      if (!type) continue;

      for (const user of recipientsFor(measure, coordinators)) {
        const key = dedupeKey(user.id, measure.id, type);
        if (existing.has(key)) continue;
        existing.add(key);
        pending.push({
          id: newId(),
          utilizadorId: user.id,
          medidaId: measure.id,
          alunoId: measure.alunoId,
          mensagem: buildMessage(measure, type, diasRestantes),
          tipo: type,
          data: clock.now().toISOString(),
          lida: false,
        });
        if (type === NOTIFICATION_TYPES.OVERDUE) summary.vencidasCriadas += 1;
        else summary.lembretesCriados += 1;
      }
    }

    // Só abre transacção (e escreve em disco) se houver algo novo.
    if (pending.length > 0) {
      db.transaction(() => { pending.forEach((n) => notifications.insert(n)); });
    }
    return summary;
  }

  /** Notificações do próprio utilizador, mais recentes primeiro. */
  function listForUser(user, query = {}) {
    if (query.tipo && !Object.values(NOTIFICATION_TYPES).includes(query.tipo)) {
      throw new ValidationError(`O parâmetro tipo deve ser um de: ${Object.values(NOTIFICATION_TYPES).join(', ')}.`);
    }
    const own = notifications.filter((n) => n.utilizadorId === user.id);
    let items = own.slice();
    if (query.lida === 'true' || query.lida === 'false') {
      items = items.filter((n) => n.lida === (query.lida === 'true'));
    }
    if (query.tipo) items = items.filter((n) => n.tipo === query.tipo);
    items.sort((a, b) => b.data.localeCompare(a.data));
    const page = paginate(items, query);
    return {
      items: page.items,
      meta: { ...page.meta, naoLidas: own.filter((n) => !n.lida).length },
    };
  }

  function markRead(id, user) {
    // Um utilizador só acede às suas notificações; as dos outros "não existem" para ele.
    const notification = notifications.findOne((n) => n.id === id && n.utilizadorId === user.id);
    if (!notification) throw new NotFoundError('Notificação não encontrada.');
    if (notification.lida) return notification;
    return db.transaction(() => notifications.update(id, {
      lida: true, lidaEm: clock.now().toISOString(),
    }));
  }

  return { checkDeadlines, listForUser, markRead };
}

module.exports = { createNotificationService };
