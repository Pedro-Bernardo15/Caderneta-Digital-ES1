'use strict';

const { ACCESS } = require('../config/permissions');

// RN03: o cumprimento só é registado por utilizadores autorizados (Coordenador e Funcionário).
module.exports = function registerMeasureRoutes(router, { controllers, auth }) {
  const c = controllers.measures;
  router.get('/api/measures', auth.protect(ACCESS.read), c.list);
  router.post('/api/measures', auth.protect(ACCESS.write), c.create);
  router.get('/api/measures/:id', auth.protect(ACCESS.read), c.get);
  router.patch('/api/measures/:id/complete', auth.protect(ACCESS.write), c.complete);
};
