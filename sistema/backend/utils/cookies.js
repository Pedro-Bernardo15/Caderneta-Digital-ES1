'use strict';

function safeDecode(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function parseCookies(header) {
  const cookies = Object.create(null);
  if (!header) return cookies;
  for (const part of header.split(';')) {
    const index = part.indexOf('=');
    if (index < 0) continue;
    const name = part.slice(0, index).trim();
    if (name && !(name in cookies)) cookies[name] = safeDecode(part.slice(index + 1).trim());
  }
  return cookies;
}

function serializeCookie(name, value, { maxAgeSeconds, secure = false, sameSite = 'Strict', path = '/' } = {}) {
  const parts = [`${name}=${encodeURIComponent(value)}`, `Path=${path}`, 'HttpOnly', `SameSite=${sameSite}`];
  if (maxAgeSeconds !== undefined) parts.push(`Max-Age=${maxAgeSeconds}`);
  if (secure) parts.push('Secure');
  return parts.join('; ');
}

/** Cookie de sessão: HttpOnly + SameSite (+ Secure em produção). */
function sessionCookie(config, token, maxAgeSeconds) {
  return serializeCookie(config.session.cookieName, token, {
    maxAgeSeconds,
    secure: config.session.cookieSecure,
    sameSite: config.session.sameSite,
  });
}

module.exports = { parseCookies, serializeCookie, sessionCookie };
