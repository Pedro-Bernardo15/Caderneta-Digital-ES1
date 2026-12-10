'use strict';

const crypto = require('node:crypto');
const { promisify } = require('node:util');

const scrypt = promisify(crypto.scrypt);

// Parâmetros do scrypt (custo de CPU/memória). Ficam guardados no próprio
// hash, o que permite aumentá-los no futuro sem invalidar hashes antigos.
const PARAMS = { N: 16384, r: 8, p: 1, keylen: 64, saltBytes: 16 };
const maxmemFor = (N, r) => 128 * N * r * 2;

function encode({ N, r, p }, salt, derived) {
  return ['scrypt', N, r, p, salt.toString('base64'), derived.toString('base64')].join('$');
}

function decode(stored) {
  if (typeof stored !== 'string') return null;
  const [alg, N, r, p, saltB64, hashB64] = stored.split('$');
  if (alg !== 'scrypt' || !saltB64 || !hashB64) return null;
  return {
    N: Number(N), r: Number(r), p: Number(p),
    salt: Buffer.from(saltB64, 'base64'),
    expected: Buffer.from(hashB64, 'base64'),
  };
}

/** Hash com salt aleatório único por palavra-passe (formato scrypt$N$r$p$salt$hash). */
async function hashPassword(plain) {
  const salt = crypto.randomBytes(PARAMS.saltBytes);
  const derived = await scrypt(plain, salt, PARAMS.keylen, {
    N: PARAMS.N, r: PARAMS.r, p: PARAMS.p, maxmem: maxmemFor(PARAMS.N, PARAMS.r),
  });
  return encode(PARAMS, salt, derived);
}

/** Versão síncrona, usada apenas no arranque para criar as contas de demonstração. */
function hashPasswordSync(plain) {
  const salt = crypto.randomBytes(PARAMS.saltBytes);
  const derived = crypto.scryptSync(plain, salt, PARAMS.keylen, {
    N: PARAMS.N, r: PARAMS.r, p: PARAMS.p, maxmem: maxmemFor(PARAMS.N, PARAMS.r),
  });
  return encode(PARAMS, salt, derived);
}

/** Comparação em tempo constante. Devolve false para hashes malformados. */
async function verifyPassword(plain, stored) {
  const parsed = decode(stored);
  if (!parsed) return false;
  const derived = await scrypt(plain, parsed.salt, parsed.expected.length, {
    N: parsed.N, r: parsed.r, p: parsed.p, maxmem: maxmemFor(parsed.N, parsed.r),
  });
  return derived.length === parsed.expected.length && crypto.timingSafeEqual(derived, parsed.expected);
}

let dummyHash = null;

/**
 * Hash descartável usado quando o utilizador não existe, para que o tempo de
 * resposta do login não revele se o username é válido.
 */
async function getDummyHash() {
  if (!dummyHash) dummyHash = await hashPassword(crypto.randomBytes(16).toString('hex'));
  return dummyHash;
}

module.exports = { hashPassword, hashPasswordSync, verifyPassword, getDummyHash };
