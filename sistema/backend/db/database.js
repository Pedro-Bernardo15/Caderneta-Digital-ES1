'use strict';

const { COLLECTIONS } = require('../config/constants');
const { Collection } = require('./collection');

const SCHEMA_VERSION = 1;

function emptyData() {
  const data = { schemaVersion: SCHEMA_VERSION };
  for (const name of COLLECTIONS) data[name] = [];
  return data;
}

/** Garante que todas as colecções existem (compatibilidade com versões anteriores). */
function normalize(parsed) {
  const data = { ...emptyData(), ...parsed };
  for (const name of COLLECTIONS) {
    if (!Array.isArray(data[name])) data[name] = [];
  }
  return data;
}

/**
 * Base de dados mantida em memória, com dois modos de persistência
 * (escolhidos pelo "driver"):
 *
 * - Ficheiro (local): carrega o JSON no arranque e grava-o, de forma atómica,
 *   no fim de cada transacção.
 * - Remoto (Supabase): o servidor pode ser "serverless" e não guardar estado
 *   entre pedidos. Por isso, cada pedido (1) recarrega os dados, (2) executa,
 *   (3) envia à base de dados apenas os registos alterados, numa transacção SQL.
 *   Os pedidos de uma mesma instância são executados um de cada vez.
 *
 * Em ambos os modos, todas as escritas passam por `transaction()`: se a função
 * lançar um erro, o estado em memória é restaurado e nada é gravado.
 */
class Database {
  constructor(driver) {
    this.driver = driver;
    this.remote = driver.remote === true;
    this.data = emptyData();
    this.created = false; // true se a base de dados estava vazia ao carregar
    this.prepare = null; // gancho (remoto): refresh + arranque inicial, definido pela app
    this._depth = 0;
    this._dirty = new Map();
    this._collections = new Map();
    this._tail = Promise.resolve();
    if (!this.remote) this._loadFromFile();
  }

  get inTransaction() {
    return this._depth > 0;
  }

  collection(name) {
    if (!COLLECTIONS.includes(name)) throw new Error(`Colecção desconhecida: ${name}`);
    if (!this._collections.has(name)) this._collections.set(name, new Collection(this, name));
    return this._collections.get(name);
  }

  // ----- Registo de alterações (usado pelo modo remoto) -----

  _entry(name) {
    let entry = this._dirty.get(name);
    if (!entry) {
      entry = { upserts: new Set(), deletes: new Set() };
      this._dirty.set(name, entry);
    }
    return entry;
  }

  markUpsert(name, id) {
    const entry = this._entry(name);
    entry.upserts.add(id);
    entry.deletes.delete(id);
  }

  markDelete(name, id) {
    const entry = this._entry(name);
    entry.deletes.add(id);
    entry.upserts.delete(id);
  }

  _cloneDirty() {
    const copy = new Map();
    for (const [name, entry] of this._dirty) {
      copy.set(name, { upserts: new Set(entry.upserts), deletes: new Set(entry.deletes) });
    }
    return copy;
  }

  // ----- Carregamento -----

  _loadFromFile() {
    const loaded = this.driver.loadSync();
    if (loaded === null) {
      this.data = emptyData();
      this.created = true;
      this.driver.saveSync(this.data);
    } else {
      this.data = normalize(loaded);
    }
  }

  /** Modo remoto: substitui a memória pelo estado actual da base de dados. */
  async refresh() {
    this.data = normalize(await this.driver.load());
    this._dirty.clear();
    this.created = COLLECTIONS.every((name) => this.data[name].length === 0);
  }

  // ----- Escrita -----

  /**
   * Executa `work` (síncrona) como unidade atómica. Devolve o seu resultado.
   * Transacções aninhadas são absorvidas pela exterior.
   */
  transaction(work) {
    if (this._depth > 0) return work();

    const snapshot = structuredClone(this.data);
    const dirtySnapshot = this._cloneDirty();
    this._depth = 1;
    try {
      const result = work();
      if (result && typeof result.then === 'function') {
        throw new Error('db.transaction() só aceita funções síncronas.');
      }
      if (!this.remote) {
        this.driver.saveSync(this.data);
        this._dirty.clear();
      }
      return result;
    } catch (error) {
      this.data = snapshot;
      this._dirty = dirtySnapshot;
      throw error;
    } finally {
      this._depth = 0;
    }
  }

  /**
   * Modo remoto: envia à base de dados os registos alterados desde o último
   * refresh, todos numa única transacção SQL. Sem alterações não faz pedidos.
   */
  async flush() {
    if (!this.remote || this._dirty.size === 0) return;

    const changes = {};
    for (const [name, entry] of this._dirty) {
      const byId = new Map(this.data[name].map((record) => [record.id, record]));
      const upserts = [...entry.upserts]
        .map((id) => byId.get(id))
        .filter(Boolean)
        .map((record) => ({ id: record.id, data: record }));
      const deletes = [...entry.deletes];
      if (upserts.length > 0 || deletes.length > 0) changes[name] = { upserts, deletes };
    }

    if (Object.keys(changes).length > 0) await this.driver.apply(changes);
    this._dirty.clear();
  }

  /**
   * Corre `work` com acesso exclusivo à base de dados. No modo local é uma
   * chamada directa. No modo remoto: espera a vez, recarrega os dados, executa
   * e grava as alterações antes de devolver (importante em serverless, onde a
   * função pode ser congelada logo após responder).
   */
  async exclusive(work) {
    if (!this.remote) return work();

    const run = this._tail.then(async () => {
      if (this.prepare) await this.prepare();
      else await this.refresh();
      const outcome = await work();
      await this.flush();
      return outcome;
    });
    this._tail = run.catch(() => {});
    return run;
  }
}

module.exports = { Database, emptyData };
