'use strict';

const { ACCESS } = require('../config/permissions');

// RN05: Direcção só lê. RN06: Funcionário regista e consulta turmas.
module.exports = function registerTurmaRoutes(router, { controllers, auth }) {
  const c = controllers.academic;
  router.get('/api/turmas', auth.protect(ACCESS.read), c.listTurmas);
  router.post('/api/turmas', auth.protect(ACCESS.write), c.createTurma);
  router.get('/api/turmas/:id', auth.protect(ACCESS.read), c.getTurma);
};
