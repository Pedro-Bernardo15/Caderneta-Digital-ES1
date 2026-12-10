'use strict';

const { ACCESS } = require('../config/permissions');

module.exports = function registerOccurrenceRoutes(router, { controllers, auth }) {
  const c = controllers.occurrences;
  router.get('/api/occurrences', auth.protect(ACCESS.read), c.list);
  router.post('/api/occurrences', auth.protect(ACCESS.write), c.create);
  router.get('/api/occurrences/:id', auth.protect(ACCESS.read), c.get);
  router.put('/api/occurrences/:id', auth.protect(ACCESS.write), c.update);
};
