'use strict';

const DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;
const DATETIME_RE = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2})(?:\.\d{1,3})?)?(Z|[+-]\d{2}:\d{2})?$/;

function isValidCalendarDate(year, month, day) {
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year
    && date.getUTCMonth() === month - 1
    && date.getUTCDate() === day;
}

/** Data pura no formato AAAA-MM-DD (rejeita, por exemplo, 2026-02-30). */
function isValidDateString(value) {
  if (typeof value !== 'string') return false;
  const m = DATE_RE.exec(value);
  return Boolean(m) && isValidCalendarDate(Number(m[1]), Number(m[2]), Number(m[3]));
}

/** Data pura ou data/hora ISO (AAAA-MM-DDTHH:mm[:ss][Z|±hh:mm]). */
function isValidDateTimeString(value) {
  if (typeof value !== 'string') return false;
  if (isValidDateString(value)) return true;
  const m = DATETIME_RE.exec(value);
  if (!m || !isValidCalendarDate(Number(m[1]), Number(m[2]), Number(m[3]))) return false;
  const seconds = m[6] === undefined ? 0 : Number(m[6]);
  return Number(m[4]) < 24 && Number(m[5]) < 60 && seconds < 60;
}

const formatters = new Map();

/** Data de "hoje" (AAAA-MM-DD) no fuso horário indicado. */
function todayString(date = new Date(), timeZone = 'UTC') {
  let formatter = formatters.get(timeZone);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat('en-CA', {
      timeZone, year: 'numeric', month: '2-digit', day: '2-digit',
    });
    formatters.set(timeZone, formatter);
  }
  return formatter.format(date);
}

function toUtcMs(dateString) {
  const [y, m, d] = dateString.slice(0, 10).split('-').map(Number);
  return Date.UTC(y, m - 1, d);
}

/** Número de dias entre duas datas (positivo se `to` for posterior a `from`). */
function daysBetween(from, to) {
  return Math.round((toUtcMs(to) - toUtcMs(from)) / 86400000);
}

function addDays(dateString, days) {
  return new Date(toUtcMs(dateString) + days * 86400000).toISOString().slice(0, 10);
}

module.exports = {
  isValidDateString, isValidDateTimeString, todayString, daysBetween, addDays,
};
