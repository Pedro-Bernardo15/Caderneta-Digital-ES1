'use strict';

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { createApp } = require('../../app');
const { createConfig } = require('../../config/config');
const { DEMO_ACCOUNTS } = require('../../services/seed.service');
const { ApiClient } = require('./apiClient');

/**
 * Arranca uma instância isolada (ficheiro JSON temporário, porta aleatória,
 * sem dados de demonstração além das três contas iniciais).
 */
async function startTestApp({ dbPath, seedDemoData = false, configOverrides = {}, keepFiles = false } = {}) {
  const dir = dbPath ? null : fs.mkdtempSync(path.join(os.tmpdir(), 'caderneta-test-'));
  const file = dbPath || path.join(dir, 'data', 'database.json');

  const config = createConfig({
    dbPath: file, seedDemoData, logLevel: 'silent', logRequests: false, ...configOverrides,
  });
  const app = createApp({ config });
  const port = await app.listen(0, '127.0.0.1');
  const baseUrl = `http://127.0.0.1:${port}`;

  const newClient = () => new ApiClient(baseUrl);

  /** Cliente já autenticado com a conta de demonstração do perfil indicado. */
  async function clientFor(role) {
    const account = DEMO_ACCOUNTS[role];
    const client = newClient();
    const res = await client.login(account.username, account.password);
    if (res.status !== 200) throw new Error(`Login de teste falhou para ${role}: ${res.status}`);
    return client;
  }

  return {
    app,
    baseUrl,
    dbPath: file,
    newClient,
    clientFor,
    async close() {
      await app.close();
      if (dir && !keepFiles) fs.rmSync(dir, { recursive: true, force: true });
    },
  };
}

module.exports = { startTestApp, DEMO_ACCOUNTS };
