'use strict';

const { createApp } = require('./createApp');

let app;
try {
  app = createApp();
} catch (error) {
  console.error(`Não foi possível arrancar: ${error.message}`);
  process.exit(1);
}

app.listen()
  .then((port) => {
    console.log(`Caderneta Digital API a escutar em http://${app.config.host}:${port}`);
    console.log(app.config.storage === 'supabase'
      ? `Base de dados: Supabase (${app.config.supabase.url})`
      : `Base de dados: ${app.config.dbPath}`);
    // O "Tempo": verifica prazos no arranque e periodicamente.
    app.scheduler.start();
  })
  .catch((error) => {
    console.error(`Falha ao iniciar o servidor: ${error.message}`);
    process.exit(1);
  });

function shutdown(signal) {
  console.log(`\n${signal} recebido; a terminar...`);
  app.close().then(() => process.exit(0));
}
process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
