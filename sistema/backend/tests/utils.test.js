'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { hashPassword, verifyPassword } = require('../utils/password');
const {
  isValidDateString, isValidDateTimeString, daysBetween, addDays, todayString,
} = require('../utils/dates');
const { Validation } = require('../utils/validators');
const { Router } = require('../utils/router');
const { parseCookies, serializeCookie } = require('../utils/cookies');

test('password: hash com salt, verificação correcta e hashes diferentes para a mesma palavra-passe', async () => {
  const a = await hashPassword('Segredo#123');
  const b = await hashPassword('Segredo#123');
  assert.notEqual(a, b, 'o salt deve ser único');
  assert.ok(a.startsWith('scrypt$'));
  assert.ok(!a.includes('Segredo'));
  assert.equal(await verifyPassword('Segredo#123', a), true);
  assert.equal(await verifyPassword('segredo#123', a), false);
  assert.equal(await verifyPassword('x', 'lixo'), false);
  assert.equal(await verifyPassword('x', undefined), false);
});

test('datas: valida calendário real, datas/horas e cálculos de dias', () => {
  assert.equal(isValidDateString('2026-02-28'), true);
  assert.equal(isValidDateString('2026-02-30'), false);
  assert.equal(isValidDateString('2024-02-29'), true);
  assert.equal(isValidDateString('2026-2-3'), false);
  assert.equal(isValidDateString(20260101), false);
  assert.equal(isValidDateTimeString('2026-05-10T09:30'), true);
  assert.equal(isValidDateTimeString('2026-05-10T25:00'), false);
  assert.equal(daysBetween('2026-12-08', '2026-12-11'), 3);
  assert.equal(daysBetween('2026-12-08', '2026-12-05'), -3);
  assert.equal(addDays('2026-12-30', 3), '2027-01-02');
  assert.match(todayString(new Date(), 'Africa/Luanda'), /^\d{4}-\d{2}-\d{2}$/);
});

test('validação: acumula erros e distingue obrigatório de opcional em modo parcial', () => {
  const v = new Validation({ nome: '', idade: 5 }, { today: '2026-12-08' });
  v.string('nome', { required: true, label: 'nome' });
  v.string('cidade', { required: true, label: 'cidade' });
  v.date('data', { required: true, label: 'data' });
  assert.equal(v.errors.length, 3);
  assert.throws(() => v.finish(), (err) => err.status === 400 && err.errors.length === 3);

  const partial = new Validation({}, { partial: true });
  partial.string('nome', { required: true });
  assert.equal(partial.errors.length, 0, 'campo ausente é ignorado em actualizações');
  const cleared = new Validation({ nome: '  ' }, { partial: true });
  cleared.string('nome', { required: true });
  assert.equal(cleared.errors.length, 1, 'mas não pode ser esvaziado');

  assert.throws(() => new Validation([]), (err) => err.status === 400);
  assert.throws(() => new Validation(null), (err) => err.status === 400);
});

test('router: parâmetros, 404 vs 405 e descodificação segura', () => {
  const router = new Router();
  router.get('/api/items/:id', () => 'get');
  router.put('/api/items/:id', () => 'put');
  assert.equal(router.resolve('GET', '/api/items/abc').params.id, 'abc');
  assert.equal(router.resolve('GET', '/api/items/a%20b').params.id, 'a b');
  assert.deepEqual(router.resolve('DELETE', '/api/items/abc').allowed.sort(), ['GET', 'PUT']);
  assert.equal(router.resolve('GET', '/outra').allowed.length, 0);
  assert.throws(() => router.resolve('GET', '/api/items/%E0%A4%A'), (err) => err.status === 400);
});

test('cookies: parse e serialização com HttpOnly/SameSite', () => {
  assert.equal(parseCookies('a=1; b=dois%20três').b, 'dois três');
  assert.equal(parseCookies(undefined).x, undefined);
  const c = serializeCookie('sid', 'abc', { maxAgeSeconds: 60, secure: true, sameSite: 'Strict' });
  for (const part of ['sid=abc', 'HttpOnly', 'SameSite=Strict', 'Max-Age=60', 'Secure', 'Path=/']) {
    assert.ok(c.includes(part), part);
  }
});
