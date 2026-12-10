'use strict';

const { ACCESS } = require('../config/permissions');

module.exports = function registerCourseRoutes(router, { controllers, auth }) {
  const c = controllers.academic;
  router.get('/api/courses', auth.protect(ACCESS.read), c.listCourses);
  router.post('/api/courses', auth.protect(ACCESS.coordinatorOnly), c.createCourse);
};
