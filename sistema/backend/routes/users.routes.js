'use strict';

const { ACCESS } = require('../config/permissions');

// RN04: apenas o Coordenador de Turno gere contas e perfis.
module.exports = function registerUserRoutes(router, { controllers, auth }) {
  const c = controllers.users;
  const guard = auth.protect(ACCESS.coordinatorOnly);
  router.get('/api/users', guard, c.list);
  router.post('/api/users', guard, c.create);
  router.get('/api/users/:id', guard, c.get);
  router.put('/api/users/:id', guard, c.update);
};
