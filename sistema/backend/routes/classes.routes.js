'use strict';

const { ACCESS } = require('../config/permissions');

module.exports = function registerClassRoutes(router, { controllers, auth }) {
  const c = controllers.academic;
  router.get('/api/classes', auth.protect(ACCESS.read), c.listClasses);
  router.post('/api/classes', auth.protect(ACCESS.coordinatorOnly), c.createClass);
};
