'use strict';

const http = require('node:http');
const { createConfig } = require('./config/config');
const { Database } = require('./db/database');
const { createLogger } = require('./utils/logger');
const { Router } = require('./utils/router');
const { createServices } = require('./services');
const { seedDatabase } = require('./services/seed.service');
const { createScheduler } = require('./services/scheduler.service');
const { createAuthMiddleware } = require('./middleware/auth');
const { createRequestHandler } = require('./middleware/requestHandler');
const { registerRoutes } = require('./routes');

/**
 * Monta a aplicação (base de dados, serviços, rotas e servidor HTTP) sem a
 * iniciar, o que permite aos testes criar instâncias isoladas.
 */
function createApp(options = {}) {
  const config = options.config || createConfig();
  const clock = options.clock || { now: () => new Date() };
  const logger = options.logger || createLogger(config.logLevel);

  const db = new Database(config.dbPath);
  seedDatabase({ db, config, clock, withDemoData: config.seedDemoData });

  const services = createServices({ db, config, clock, logger });
  const auth = createAuthMiddleware({ config, sessions: services.sessions, users: services.users });

  const router = new Router();
  registerRoutes(router, { config, services, auth });

  const server = http.createServer(createRequestHandler({ router, config, logger }));
  const scheduler = createScheduler({ notifications: services.notifications, config, logger });

  function listen(port = config.port, host = config.host) {
    return new Promise((resolve, reject) => {
      server.once('error', reject);
      server.listen(port, host, () => {
        server.off('error', reject);
        resolve(server.address().port);
      });
    });
  }

  function close() {
    scheduler.stop();
    return new Promise((resolve) => {
      server.close(() => resolve());
      if (typeof server.closeAllConnections === 'function') server.closeAllConnections();
    });
  }

  return { config, db, services, server, scheduler, listen, close };
}

module.exports = { createApp };
