'use strict';

const { ACCESS } = require('../config/permissions');

module.exports = function registerAuthRoutes(router, { controllers, auth }) {
  const c = controllers.auth;
  router.post('/api/auth/login', c.login);
  router.post('/api/auth/logout', c.logout);
  router.get('/api/auth/me', auth.protect(ACCESS.authenticated), c.me);
};
