'use strict';

const { ACCESS } = require('../config/permissions');

// RN06: o Funcionário consulta alunos; só o Coordenador os cria e altera.
module.exports = function registerStudentRoutes(router, { controllers, auth }) {
  const c = controllers.students;
  router.get('/api/students', auth.protect(ACCESS.read), c.list);
  router.post('/api/students', auth.protect(ACCESS.coordinatorOnly), c.create);
  router.get('/api/students/:id', auth.protect(ACCESS.read), c.get);
  router.put('/api/students/:id', auth.protect(ACCESS.coordinatorOnly), c.update);
  router.get('/api/students/:id/history', auth.protect(ACCESS.read), c.history);
};
