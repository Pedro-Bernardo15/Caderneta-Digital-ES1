'use strict';

const fs = require('node:fs');
const path = require('node:path');

/**
 * Persistência em ficheiro JSON (modo local, sem dependências externas).
 * A escrita é atómica: ficheiro temporário + fsync + rename, pelo que um
 * crash a meio nunca deixa o ficheiro principal truncado.
 */
class FileDriver {
  constructor(filePath) {
    this.filePath = filePath;
    this.remote = false;
  }

  /** Devolve os dados guardados, ou null se o ficheiro ainda não existe/está vazio. */
  loadSync() {
    fs.mkdirSync(path.dirname(this.filePath), { recursive: true });
    const raw = fs.existsSync(this.filePath) ? fs.readFileSync(this.filePath, 'utf8') : '';
    if (raw.trim() === '') return null;

    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch {
      // Nunca sobrescrever um ficheiro corrompido: perder-se-iam os dados.
      throw new Error(
        `O ficheiro "${this.filePath}" não contém JSON válido. Corrija-o ou restaure uma cópia antes de arrancar.`,
      );
    }
    if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
      throw new Error(`O ficheiro "${this.filePath}" tem uma estrutura inválida.`);
    }
    return parsed;
  }

  saveSync(data) {
    const tmp = `${this.filePath}.${process.pid}.tmp`;
    const fd = fs.openSync(tmp, 'w');
    try {
      fs.writeFileSync(fd, JSON.stringify(data, null, 2));
      fs.fsyncSync(fd);
    } finally {
      fs.closeSync(fd);
    }
    fs.renameSync(tmp, this.filePath);
  }
}

module.exports = { FileDriver };
