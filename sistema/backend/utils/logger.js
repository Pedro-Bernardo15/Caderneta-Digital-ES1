'use strict';

const LEVELS = { silent: 0, error: 1, info: 2 };

function createLogger(level = 'info') {
  const threshold = LEVELS[level] ?? LEVELS.info;
  return {
    info: (...args) => { if (threshold >= LEVELS.info) console.log(...args); },
    error: (...args) => { if (threshold >= LEVELS.error) console.error(...args); },
  };
}

module.exports = { createLogger };
