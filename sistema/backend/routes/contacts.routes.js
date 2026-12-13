'use strict';

const { ACCESS } = require('../config/permissions');

// RN07: os contactos são registados pelo Coordenador de Turno e lidos apenas
// por Coordenador e Direcção; o Funcionário não acede a estes dados pessoais.
module.exports = function registerContactRoutes(router, { controllers, auth }) {
  const c = controllers.contacts;
  router.post('/api/contacts', auth.protect(ACCESS.coordinatorOnly), c.create);
  router.get('/api/students/:id/contacts', auth.protect(ACCESS.followUp), c.listForStudent);
};
