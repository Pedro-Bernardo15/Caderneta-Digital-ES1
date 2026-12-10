'use strict';

const { ACCESS } = require('../config/permissions');

module.exports = function registerNotificationRoutes(router, { controllers, auth }) {
  const c = controllers.notifications;
  // Cada utilizador só vê e marca as suas próprias notificações.
  router.get('/api/notifications', auth.protect(ACCESS.authenticated), c.list);
  router.patch('/api/notifications/:id/read', auth.protect(ACCESS.authenticated), c.markRead);
  // Acciona manualmente a verificação de prazos (o "Tempo" também a corre automaticamente).
  router.post('/api/notifications/check', auth.protect(ACCESS.coordinatorOnly), c.check);
  // Chamada diária pelo Vercel Cron (serverless não tem processo permanente).
  // Protegida por CRON_SECRET; sem ele a rota fica desactivada.
  router.get('/api/cron/check-deadlines', auth.requireCronSecret, c.check);
};
