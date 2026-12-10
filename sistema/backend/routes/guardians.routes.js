'use strict';

const { ACCESS } = require('../config/permissions');

// RN07: encarregados não têm acesso; são geridos pelo Coordenador de Turno.
module.exports = function registerGuardianRoutes(router, { controllers, auth }) {
  const c = controllers.guardians;
  router.get('/api/guardians', auth.protect(ACCESS.read), c.list);
  router.post('/api/guardians', auth.protect(ACCESS.coordinatorOnly), c.create);
  router.post('/api/students/:id/guardians', auth.protect(ACCESS.coordinatorOnly), c.link);
  router.get('/api/students/:id/guardians', auth.protect(ACCESS.read), c.listForStudent);
};
