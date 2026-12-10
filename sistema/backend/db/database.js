'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { COLLECTIONS } = require('../config/constants');
const { Collection } = require('./collection');

const SCHEMA_VERSION = 1;

function emptyData() {
  const data = { schemaVersion: SCHEMA_VERSION };
  for (const name of COLLECTIONS) data[name] = [];
  return data;
}

/**
 * Base de dados em ficheiro JSON, mantida em memória e persistida de forma
 * atómica (escrita num ficheiro temporário + fsync + rename).
 *
 * Todas as escritas passam por `transaction()`: se a função lançar um erro, o
 * estado em memória é restaurado e nada é gravado em disco, garantindo que
 * memória e ficheiro nunca ficam inconsistentes.
 */
class Database {
  constructor(filePath) {
    this.filePath = filePath;
    this.data = null;
    this.created = false; // true se o ficheiro foi criado neste arranque
    this._depth = 0;
    this._collections = new Map();
    this._load();
  }

  get inTransaction() {
    return this._depth > 0;
  }

  collection(name) {
    if (!COLLECTIONS.includes(name)) throw new Error(`Colecção desconhecida: ${name}`);
    if (!this._collections.has(name)) this._collections.set(name, new Collection(this, name));
    return this._collections.get(name);
  }

  _load() {
    fs.mkdirSync(path.dirname(this.filePath), { recursive: true });
    const raw = fs.existsSync(this.filePath) ? fs.readFileSync(this.filePath, 'utf8') : '';

    if (raw.trim() === '') {
      this.data = emptyData();
      this.created = true;
      this._persist();
      return;
    }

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

    // Garante que todas as colecções existem (compatibilidade com versões anteriores).
    this.data = { ...emptyData(), ...parsed };
    for (const name of COLLECTIONS) {
      if (!Array.isArray(this.data[name])) this.data[name] = [];
    }
  }

  /** Escrita atómica: um crash a meio nunca deixa o ficheiro principal truncado. */
  _persist() {
    const tmp = `${this.filePath}.${process.pid}.tmp`;
    const fd = fs.openSync(tmp, 'w');
    try {
      fs.writeFileSync(fd, JSON.stringify(this.data, null, 2));
      fs.fsyncSync(fd);
    } finally {
      fs.closeSync(fd);
    }
    fs.renameSync(tmp, this.filePath);
  }

  /**
   * Executa `work` (síncrona) como unidade atómica. Devolve o seu resultado.
   * Transacções aninhadas são absorvidas pela exterior.
   */
  transaction(work) {
    if (this._depth > 0) return work();

    const snapshot = structuredClone(this.data);
    this._depth = 1;
    try {
      const result = work();
      if (result && typeof result.then === 'function') {
        throw new Error('db.transaction() só aceita funções síncronas.');
      }
      this._persist();
      return result;
    } catch (error) {
      this.data = snapshot;
      throw error;
    } finally {
      this._depth = 0;
    }
  }
}

module.exports = { Database };
