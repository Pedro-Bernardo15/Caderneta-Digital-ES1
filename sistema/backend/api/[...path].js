'use strict';

/**
 * Ponto de entrada para a Vercel (função serverless). O vercel.json reencaminha
 * todos os caminhos para aqui; a aplicação é criada uma vez por instância e
 * reutilizada nos pedidos seguintes.
 */
const { createApp } = require('../createApp');

let app = null;
let startupError = null;

module.exports = async function handler(req, res) {
  try {
    if (!app && !startupError) app = createApp();
  } catch (error) {
    startupError = error;
    console.error('Falha ao iniciar a aplicação:', error);
  }

  if (startupError) {
    res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ success: false, message: 'Erro de configuração do servidor.', errors: [] }));
    return;
  }
  return app.handler(req, res);
};
