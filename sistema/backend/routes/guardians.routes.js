'use strict';

const { ACCESS } = require('../config/permissions');

// RN07: os encarregados são geridos pelo Coordenador de Turno e lidos apenas
// por Coordenador e Direcção; o Funcionário não acede a estes dados pessoais.
module.exports = function registerGuardianRoutes(router, { controllers, auth }) {
  const c = controllers.guardians;
  router.get('/api/guardians', auth.protect(ACCESS.followUp), c.list);
  router.post('/api/guardians', auth.protect(ACCESS.coordinatorOnly), c.create);
  router.post('/api/students/:id/guardians', auth.protect(ACCESS.coordinatorOnly), c.link);
  router.get('/api/students/:id/guardians', auth.protect(ACCESS.followUp), c.listForStudent);
};
