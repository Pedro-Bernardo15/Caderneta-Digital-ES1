'use strict';

/**
 * Acesso a uma colecção do JSON. As leituras são livres; as escritas só são
 * permitidas dentro de `db.transaction()`, o que garante persistência.
 */
class Collection {
  constructor(db, name) {
    this.db = db;
    this.name = name;
  }

  // Lido sempre a partir de db.data, que é substituído num rollback.
  get items() {
    return this.db.data[this.name];
  }

  all() { return this.items; }

  count(predicate) {
    return predicate ? this.items.filter(predicate).length : this.items.length;
  }

  findById(id) {
    return this.items.find((item) => item.id === id) || null;
  }

  findOne(predicate) {
    return this.items.find(predicate) || null;
  }

  filter(predicate) {
    return this.items.filter(predicate);
  }

  insert(record) {
    this._assertWritable();
    this.items.push(record);
    return record;
  }

  update(id, patch) {
    this._assertWritable();
    const record = this.findById(id);
    if (!record) return null;
    Object.assign(record, patch);
    return record;
  }

  _assertWritable() {
    if (!this.db.inTransaction) {
      throw new Error(`Escrita em "${this.name}" fora de uma transacção.`);
    }
  }
}

module.exports = { Collection };
