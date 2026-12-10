'use strict';

/**
 * Persistência no Supabase (Postgres), usando a API REST (PostgREST) com
 * `fetch` nativo — sem bibliotecas.
 *
 * Só são usadas duas funções SQL (ver supabase/schema.sql):
 *   - caderneta_load()          devolve todas as tabelas num único JSON;
 *   - caderneta_apply(changes)  grava inserções/alterações/remoções numa
 *                               única transacção (tudo ou nada).
 *
 * A chave de serviço (secret/service_role) só existe no servidor e nunca é
 * enviada ao browser.
 */
class SupabaseDriver {
  constructor({ url, serviceKey, timeoutMs = 15000 }) {
    if (!url || !serviceKey) {
      throw new Error('Supabase: defina SUPABASE_URL e SUPABASE_SERVICE_KEY.');
    }
    this.remote = true;
    this.baseUrl = String(url).replace(/\/+$/, '');
    this.serviceKey = serviceKey;
    this.timeoutMs = timeoutMs;
  }

  async _rpc(name, body) {
    const headers = { 'Content-Type': 'application/json', apikey: this.serviceKey };
    // As chaves antigas (service_role) são JWT e também vão em Authorization;
    // as novas (sb_secret_...) só em apikey.
    if (this.serviceKey.startsWith('eyJ')) headers.Authorization = `Bearer ${this.serviceKey}`;

    const response = await fetch(`${this.baseUrl}/rest/v1/rpc/${name}`, {
      method: 'POST',
      headers,
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(this.timeoutMs),
    });
    const text = await response.text();
    if (!response.ok) {
      // O detalhe fica só nos logs do servidor; o cliente recebe um erro genérico.
      throw new Error(`Supabase ${name} falhou (HTTP ${response.status}): ${text.slice(0, 300)}`);
    }
    return text ? JSON.parse(text) : null;
  }

  /** Devolve { colecção: [registos] }. */
  async load() {
    const data = await this._rpc('caderneta_load', {});
    return data && typeof data === 'object' && !Array.isArray(data) ? data : {};
  }

  /** changes = { colecção: { upserts: [{ id, data }], deletes: [id] } } */
  async apply(changes) {
    await this._rpc('caderneta_apply', { changes });
  }
}

module.exports = { SupabaseDriver };
