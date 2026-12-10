'use strict';

/**
 * O actor "Tempo": executa a verificação de prazos no arranque e depois
 * periodicamente (servidor sempre ligado). Em serverless (Vercel) não há
 * processo permanente: a verificação é chamada pelo Vercel Cron em
 * GET /api/cron/check-deadlines.
 *
 * O timer não impede o processo de terminar.
 */
function createScheduler({ notifications, db, config, logger }) {
  let timer = null;

  const logResult = (result) => {
    logger.info(
      `[prazos] verificadas=${result.verificadas} lembretes=${result.lembretesCriados} vencidas=${result.vencidasCriadas}`,
    );
    return result;
  };
  const logFailure = (error) => {
    logger.error('[prazos] falha na verificação:', error);
    return null;
  };

  /** Local: síncrono (devolve o resultado). Remoto: devolve uma Promise. */
  function runOnce() {
    if (db.remote) {
      return db.exclusive(async () => notifications.checkDeadlines()).then(logResult, logFailure);
    }
    try {
      return logResult(notifications.checkDeadlines());
    } catch (error) {
      return logFailure(error);
    }
  }

  function start() {
    if (timer) return;
    runOnce();
    timer = setInterval(runOnce, config.deadlines.checkIntervalMs);
    timer.unref();
  }

  function stop() {
    if (timer) clearInterval(timer);
    timer = null;
  }

  return { start, stop, runOnce };
}

module.exports = { createScheduler };
