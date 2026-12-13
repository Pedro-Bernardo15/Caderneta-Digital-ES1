'use strict';

const { ok, created } = require('../utils/http');
const { parseCookies, sessionCookie } = require('../utils/cookies');
const { clientIp } = require('../utils/clientIp');

/**
 * Controladores: traduzem pedidos HTTP em chamadas aos serviços e devolvem a
 * resposta. Não contêm regras de negócio.
 */
function createControllers({ config, services }) {
  const {
    auth, users, academic, students, occurrences, measures, history,
    guardians, contacts, meetings, notifications, reports,
  } = services;

  return {
    auth: {
      login: async (req) => {
        const { user, token, maxAgeSeconds } = await auth.login(req.body, { ip: clientIp(req, config) });
        return ok({ user }, {
          message: 'Sessão iniciada com sucesso.',
          headers: { 'Set-Cookie': sessionCookie(config, token, maxAgeSeconds) },
        });
      },
      // Idempotente: termina a sessão se existir e limpa sempre a cookie.
      logout: (req) => {
        auth.logout(parseCookies(req.headers.cookie)[config.session.cookieName]);
        return ok(undefined, {
          message: 'Sessão terminada.',
          headers: { 'Set-Cookie': sessionCookie(config, '', 0) },
        });
      },
      me: (req) => ok({ user: users.toPublicUser(req.user) }),
    },

    users: {
      list: (req) => { const r = users.list(req.query); return ok(r.items, { meta: r.meta }); },
      create: async (req) => created(await users.create(req.body), { message: 'Utilizador criado com sucesso.' }),
      get: (req) => ok(users.getById(req.params.id)),
      update: async (req) => ok(
        await users.update(req.params.id, req.body, req.user, { sessionToken: req.sessionToken }),
        { message: 'Utilizador actualizado com sucesso.' },
      ),
    },

    academic: {
      listShifts: () => ok(academic.listShifts()),
      createShift: (req) => created(academic.createShift(req.body, req.user), { message: 'Turno criado com sucesso.' }),
      listCourses: () => ok(academic.listCourses()),
      createCourse: (req) => created(academic.createCourse(req.body, req.user), { message: 'Curso criado com sucesso.' }),
      listClasses: (req) => ok(academic.listClasses(req.query)),
      createClass: (req) => created(academic.createClass(req.body, req.user), { message: 'Classe criada com sucesso.' }),
      listTurmas: (req) => ok(academic.listTurmas(req.query)),
      createTurma: (req) => created(academic.createTurma(req.body, req.user), { message: 'Turma criada com sucesso.' }),
      getTurma: (req) => ok(academic.getTurma(req.params.id)),
    },

    students: {
      list: (req) => { const r = students.list(req.query); return ok(r.items, { meta: r.meta }); },
      create: (req) => created(students.create(req.body, req.user), { message: 'Aluno registado com sucesso.' }),
      get: (req) => ok(students.getById(req.params.id)),
      update: (req) => ok(students.update(req.params.id, req.body, req.user), { message: 'Aluno actualizado com sucesso.' }),
      history: (req) => ok(history.getStudentHistory(req.params.id, req.query, req.user)),
    },

    occurrences: {
      list: (req) => { const r = occurrences.list(req.query); return ok(r.items, { meta: r.meta }); },
      create: (req) => created(occurrences.create(req.body, req.user), { message: 'Ocorrência registada com sucesso.' }),
      get: (req) => ok(occurrences.getById(req.params.id)),
      update: (req) => ok(occurrences.update(req.params.id, req.body, req.user), { message: 'Ocorrência actualizada com sucesso.' }),
    },

    measures: {
      list: (req) => { const r = measures.list(req.query); return ok(r.items, { meta: r.meta }); },
      create: (req) => created(measures.create(req.body, req.user), { message: 'Medida registada com sucesso.' }),
      get: (req) => ok(measures.getById(req.params.id)),
      complete: (req) => ok(measures.complete(req.params.id, req.body, req.user), { message: 'Cumprimento da medida registado com sucesso.' }),
    },

    guardians: {
      list: (req) => { const r = guardians.list(req.query); return ok(r.items, { meta: r.meta }); },
      create: (req) => created(guardians.create(req.body, req.user), { message: 'Encarregado de educação registado com sucesso.' }),
      link: (req) => created(guardians.linkToStudent(req.params.id, req.body, req.user), { message: 'Encarregado associado ao aluno com sucesso.' }),
      listForStudent: (req) => ok(guardians.listForStudent(req.params.id)),
    },

    contacts: {
      create: (req) => created(contacts.create(req.body, req.user), { message: 'Contacto registado com sucesso.' }),
      listForStudent: (req) => ok(contacts.listForStudent(req.params.id)),
    },

    meetings: {
      list: (req) => { const r = meetings.list(req.query); return ok(r.items, { meta: r.meta }); },
      create: (req) => created(meetings.create(req.body, req.user), { message: 'Reunião agendada com sucesso.' }),
      update: (req) => ok(meetings.update(req.params.id, req.body, req.user), { message: 'Reunião actualizada com sucesso.' }),
    },

    notifications: {
      list: (req) => { const r = notifications.listForUser(req.user, req.query); return ok(r.items, { meta: r.meta }); },
      markRead: (req) => ok(notifications.markRead(req.params.id, req.user), { message: 'Notificação marcada como lida.' }),
      check: () => ok(notifications.checkDeadlines(), { message: 'Verificação de prazos concluída.' }),
    },

    reports: {
      occurrencesByClass: (req) => ok(reports.occurrencesByClass(req.query)),
      measures: (req) => ok(reports.measuresReport(req.query)),
      summary: () => ok(reports.summary()),
    },

    health: () => ok({ status: 'ok' }),

    // Raiz da API: evita um 404 confuso ao abrir o endereço no browser.
    info: () => ok({
      nome: 'Caderneta Digital API',
      versao: '1.0.0',
      estado: 'ok',
      mensagem: 'Esta é uma API REST. Os recursos estão em /api/... (ex.: POST /api/auth/login).',
      endpoints: ['/api/health', '/api/auth/login', '/api/auth/me', '/api/students', '/api/occurrences', '/api/measures'],
    }),
  };
}

module.exports = { createControllers };
