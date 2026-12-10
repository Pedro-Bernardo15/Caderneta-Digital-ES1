'use strict';

const { ACCESS } = require('../config/permissions');

module.exports = function registerShiftRoutes(router, { controllers, auth }) {
  const c = controllers.academic;
  router.get('/api/shifts', auth.protect(ACCESS.read), c.listShifts);
  router.post('/api/shifts', auth.protect(ACCESS.coordinatorOnly), c.createShift);
};
