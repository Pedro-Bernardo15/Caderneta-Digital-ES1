'use strict';

/**
 * Acesso a uma colecção. As leituras são livres; as escritas só são
 * permitidas dentro de `db.transaction()` e ficam registadas como "alteradas"
 * para o modo remoto saber exactamente o que enviar à base de dados.
 */
class Collection {
  constructor(db, name) {
    this.db = db;
    this.name = name;
  }

  // Lido sempre a partir de db.data, que é substituído num rollback/refresh.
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
    this.db.markUpsert(this.name, record.id);
    return record;
  }

  update(id, patch) {
    this._assertWritable();
    const record = this.findById(id);
    if (!record) return null;
    Object.assign(record, patch);
    this.db.markUpsert(this.name, id);
    return record;
  }

  remove(id) {
    this._assertWritable();
    const index = this.items.findIndex((item) => item.id === id);
    if (index < 0) return false;
    this.items.splice(index, 1);
    this.db.markDelete(this.name, id);
    return true;
  }

  /** Remove todos os registos que satisfazem o predicado; devolve quantos. */
  removeWhere(predicate) {
    this._assertWritable();
    const ids = this.items.filter(predicate).map((item) => item.id);
    ids.forEach((id) => this.remove(id));
    return ids.length;
  }

  _assertWritable() {
    if (!this.db.inTransaction) {
      throw new Error(`Escrita em "${this.name}" fora de uma transacção.`);
    }
  }
}

module.exports = { Collection };
