'use strict';

const { ACCESS } = require('../config/permissions');

// RN07: as reuniões são agendadas pelo Coordenador de Turno e lidas apenas por
// Coordenador e Direcção; o Funcionário não acede a estes dados pessoais.
module.exports = function registerMeetingRoutes(router, { controllers, auth }) {
  const c = controllers.meetings;
  router.get('/api/meetings', auth.protect(ACCESS.followUp), c.list);
  router.post('/api/meetings', auth.protect(ACCESS.coordinatorOnly), c.create);
  router.put('/api/meetings/:id', auth.protect(ACCESS.coordinatorOnly), c.update);
};
