'use strict';

const { ACCESS } = require('../config/permissions');

// RN05/RN06: relatórios apenas para Coordenador e Direcção.
module.exports = function registerReportRoutes(router, { controllers, auth }) {
  const c = controllers.reports;
  const guard = auth.protect(ACCESS.reports);
  router.get('/api/reports/occurrences-by-class', guard, c.occurrencesByClass);
  router.get('/api/reports/measures', guard, c.measures);
  router.get('/api/reports/summary', guard, c.summary);
};
