'use strict';

const { ACCESS } = require('../config/permissions');

module.exports = function registerMeetingRoutes(router, { controllers, auth }) {
  const c = controllers.meetings;
  router.get('/api/meetings', auth.protect(ACCESS.read), c.list);
  router.post('/api/meetings', auth.protect(ACCESS.coordinatorOnly), c.create);
  router.put('/api/meetings/:id', auth.protect(ACCESS.coordinatorOnly), c.update);
};
