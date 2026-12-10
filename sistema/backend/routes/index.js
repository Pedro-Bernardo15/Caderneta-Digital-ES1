'use strict';

const { createControllers } = require('../controllers');

const modules = [
  require('./auth.routes'),
  require('./users.routes'),
  require('./shifts.routes'),
  require('./courses.routes'),
  require('./classes.routes'),
  require('./turmas.routes'),
  require('./students.routes'),
  require('./occurrences.routes'),
  require('./measures.routes'),
  require('./guardians.routes'),
  require('./contacts.routes'),
  require('./meetings.routes'),
  require('./notifications.routes'),
  require('./reports.routes'),
];

/** Regista todas as rotas da API no router. */
function registerRoutes(router, { config, services, auth }) {
  const controllers = createControllers({ config, services });
  router.get('/', controllers.info);
  router.get('/api', controllers.info);
  router.get('/api/health', controllers.health);
  for (const register of modules) register(router, { controllers, auth });
}

module.exports = { registerRoutes };
