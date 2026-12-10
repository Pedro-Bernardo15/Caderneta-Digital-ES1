'use strict';

/**
 * O actor "Tempo": executa a verificação de prazos no arranque e depois
 * periodicamente. O timer não impede o processo de terminar.
 */
function createScheduler({ notifications, config, logger }) {
  let timer = null;

  function runOnce() {
    try {
      const result = notifications.checkDeadlines();
      logger.info(
        `[prazos] verificadas=${result.verificadas} lembretes=${result.lembretesCriados} vencidas=${result.vencidasCriadas}`,
      );
      return result;
    } catch (error) {
      logger.error('[prazos] falha na verificação:', error);
      return null;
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
