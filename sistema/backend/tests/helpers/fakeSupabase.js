'use strict';

const http = require('node:http');

/**
 * Supabase simulado: implementa as duas funções RPC do schema.sql com a mesma
 * semântica (upsert preservando a ordem, deletes, e gravação atómica).
 * Permite testar o driver, o modo remoto e a entrada da Vercel sem rede.
 * (O SQL real foi validado à parte num Postgres.)
 */
async function startFakeSupabase({ serviceKey = 'test-key' } = {}) {
  const tables = new Map(); // colecção -> Map(id -> { seq, data })
  let seq = 0;
  const state = { applyCalls: 0, loadCalls: 0, failNextApply: false, delayMs: 0 };

  const table = (name) => {
    if (!tables.has(name)) tables.set(name, new Map());
    return tables.get(name);
  };

  const send = (res, status, body) => {
    const text = body === undefined ? '' : JSON.stringify(body);
    res.writeHead(status, { 'Content-Type': 'application/json' });
    res.end(text);
  };

  const server = http.createServer(async (req, res) => {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    const body = chunks.length ? JSON.parse(Buffer.concat(chunks).toString('utf8')) : {};

    if (req.headers.apikey !== serviceKey) return send(res, 401, { message: 'Invalid API key' });
    if (state.delayMs) await new Promise((r) => setTimeout(r, state.delayMs));

    if (req.url === '/rest/v1/rpc/caderneta_load') {
      state.loadCalls += 1;
      const result = {};
      for (const [name, rows] of tables) {
        result[name] = [...rows.values()].sort((a, b) => a.seq - b.seq).map((r) => structuredClone(r.data));
      }
      return send(res, 200, result);
    }

    if (req.url === '/rest/v1/rpc/caderneta_apply') {
      state.applyCalls += 1;
      if (state.failNextApply) {
        state.failNextApply = false;
        return send(res, 500, { message: 'falha simulada' });
      }
      // Tudo ou nada: valida e prepara tudo antes de alterar o estado.
      const staged = [];
      for (const [name, change] of Object.entries(body.changes || {})) {
        for (const item of change.upserts || []) staged.push(['up', name, item]);
        for (const id of change.deletes || []) staged.push(['del', name, id]);
      }
      for (const [op, name, item] of staged) {
        if (op === 'up') {
          const rows = table(name);
          const existing = rows.get(item.id);
          rows.set(item.id, { seq: existing ? existing.seq : (seq += 1), data: structuredClone(item.data) });
        } else {
          table(name).delete(item);
        }
      }
      return send(res, 204);
    }

    return send(res, 404, { message: 'not found' });
  });

  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const url = `http://127.0.0.1:${server.address().port}`;

  return {
    url,
    serviceKey,
    state,
    rows: (name) => [...table(name).values()].map((r) => r.data),
    count: (name) => table(name).size,
    close: () => new Promise((resolve) => {
      server.close(() => resolve());
      server.closeAllConnections?.();
    }),
  };
}

module.exports = { startFakeSupabase };
