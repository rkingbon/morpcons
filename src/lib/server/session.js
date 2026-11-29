/**
 * Stateless, signed license session.
 *
 * The cookie holds only the Polar license-key *id* (not the key), a masked
 * display key, and timestamps, signed with HMAC-SHA256. It is HttpOnly, so page
 * scripts can't read it, and SameSite=Lax.
 */
import { createHmac, timingSafeEqual } from 'node:crypto';

export const COOKIE_NAME = 'mg_license';
export const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 days; entitlement is re-checked server-side anyway

const b64url = (buf) => Buffer.from(buf).toString('base64url');

function sign(payload, secret) {
  return b64url(createHmac('sha256', secret).update(payload).digest());
}

export function secretUsable(secret) {
  return typeof secret === 'string' && secret.length >= 32;
}

/** @param {{ kid: string, dk?: string|null, exp?: string|null }} data */
export function createSessionToken(data, secret, now = Date.now()) {
  if (!secretUsable(secret)) throw new Error('SESSION_SECRET must be at least 32 characters.');
  const payload = b64url(JSON.stringify({ v: 1, kid: data.kid, dk: data.dk || null, lexp: data.exp || null, iat: now, exp: now + SESSION_TTL_MS }));
  return `${payload}.${sign(payload, secret)}`;
}

/** Returns the session payload or null if missing, tampered or expired. */
export function readSessionToken(token, secret, now = Date.now()) {
  if (!token || typeof token !== 'string' || !secretUsable(secret)) return null;
  const [payload, sig] = token.split('.');
  if (!payload || !sig) return null;
  const expected = Buffer.from(sign(payload, secret));
  const given = Buffer.from(sig);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (data.v !== 1 || typeof data.kid !== 'string' || typeof data.exp !== 'number' || data.exp <= now) return null;
    return data;
  } catch {
    return null;
  }
}

export function cookieOptions(secure) {
  return {
    httpOnly: true,
    secure,
    sameSite: 'lax',
    path: '/',
    maxAge: Math.floor(SESSION_TTL_MS / 1000),
  };
}
