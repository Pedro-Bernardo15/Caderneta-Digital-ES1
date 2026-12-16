'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { createConfig } = require('../config/config');

/** Corre `fn` com variáveis de ambiente temporárias e restaura-as no fim. */
function withEnv(vars, fn) {
  const saved = {};
  for (const [key, value] of Object.entries(vars)) {
    saved[key] = process.env[key];
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
  try {
    return fn();
  } finally {
    for (const [key, value] of Object.entries(saved)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  }
}

test('dados escolares de demonstração só são criados em desenvolvimento', () => {
  // Local (sem NODE_ENV nem VERCEL): as três contas e os dados de exemplo.
  const local = withEnv(
    { SEED_DEMO_DATA: undefined, NODE_ENV: undefined, VERCEL: undefined },
    () => createConfig(),
  );
  assert.equal(local.seedDemoData, true);

  const production = withEnv(
    { SEED_DEMO_DATA: undefined, NODE_ENV: 'production', VERCEL: undefined },
    () => createConfig(),
  );
  assert.equal(production.seedDemoData, false);

  // Na Vercel o NODE_ENV não é definido automaticamente: VERCEL=1 tem de chegar.
  const vercel = withEnv(
    { SEED_DEMO_DATA: undefined, NODE_ENV: undefined, VERCEL: '1' },
    () => createConfig(),
  );
  assert.equal(vercel.seedDemoData, false);
});

test('SEED_DEMO_DATA pedido explicitamente sobrepõe-se à detecção automática', () => {
  const forcedOn = withEnv(
    { SEED_DEMO_DATA: 'true', NODE_ENV: 'production', VERCEL: '1' },
    () => createConfig(),
  );
  assert.equal(forcedOn.seedDemoData, true);

  const forcedOff = withEnv(
    { SEED_DEMO_DATA: 'false', NODE_ENV: undefined, VERCEL: undefined },
    () => createConfig(),
  );
  assert.equal(forcedOff.seedDemoData, false);
});
