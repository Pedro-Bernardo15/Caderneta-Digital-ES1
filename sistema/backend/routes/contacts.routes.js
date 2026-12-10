'use strict';

const { ACCESS } = require('../config/permissions');

// RN07: os contactos são realizados e registados pelo Coordenador de Turno.
module.exports = function registerContactRoutes(router, { controllers, auth }) {
  const c = controllers.contacts;
  router.post('/api/contacts', auth.protect(ACCESS.coordinatorOnly), c.create);
  router.get('/api/students/:id/contacts', auth.protect(ACCESS.read), c.listForStudent);
};
