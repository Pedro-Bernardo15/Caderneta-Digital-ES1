'use strict';

const { ACCESS } = require('../config/permissions');

module.exports = function registerStudentRoutes(router, { controllers, auth }) {
  const c = controllers.students;
  router.get('/api/students', auth.protect(ACCESS.read), c.list);
  router.post('/api/students', auth.protect(ACCESS.write), c.create);
  router.get('/api/students/:id', auth.protect(ACCESS.read), c.get);
  router.put('/api/students/:id', auth.protect(ACCESS.write), c.update);
  router.get('/api/students/:id/history', auth.protect(ACCESS.read), c.history);
};
