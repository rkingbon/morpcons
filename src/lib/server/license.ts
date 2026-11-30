/**
 * Glue between Astro requests and the license modules.
 * Reads secrets from `astro:env/server` at runtime — nothing here is bundled for the browser.
 */
import type { APIContext, AstroCookieSetOptions } from 'astro';
import {
  POLAR_ACCESS_TOKEN,
  POLAR_API_BASE,
  POLAR_BENEFIT_ID,
  POLAR_ORGANIZATION_ID,
  POLAR_SERVER,
  SESSION_SECRET,
  TRUST_PROXY,
} from 'astro:env/server';
import { createPolarClient, isConfigured, STATE_MESSAGES } from './polar-client.js';
import { COOKIE_NAME, cookieOptions, createSessionToken, readSessionToken, secretUsable } from './session.js';
import { createRateLimiter } from './ratelimit.js';

const polarConfig = {
  token: POLAR_ACCESS_TOKEN || '',
  organizationId: POLAR_ORGANIZATION_ID || '',
  benefitId: POLAR_BENEFIT_ID || '',
  server: POLAR_SERVER,
  base: POLAR_API_BASE || undefined,
};

export const licensingEnabled = isConfigured(polarConfig) && secretUsable(SESSION_SECRET);
export const polar = createPolarClient(polarConfig);
export const environment = POLAR_SERVER;

// 6 unlock attempts per IP per 15 minutes, 60 per hour across the whole site.
const perIp = createRateLimiter({ limit: 6, windowMs: 15 * 60 * 1000 });
const global = createRateLimiter({ limit: 60, windowMs: 60 * 60 * 1000 });
// Gated downloads / source views: generous, but bounded.
const downloads = createRateLimiter({ limit: 60, windowMs: 10 * 60 * 1000 });

export function clientIp(ctx: APIContext): string {
  if (TRUST_PROXY) {
    const fwd = ctx.request.headers.get('x-forwarded-for');
    if (fwd) return fwd.split(',')[0].trim();
  }
  try {
    return ctx.clientAddress || 'unknown';
  } catch {
    return 'unknown';
  }
}

export function takeUnlockAttempt(ctx: APIContext) {
  const ip = perIp.take(clientIp(ctx));
  if (!ip.allowed) return ip;
  return global.take('all');
}

export function takeDownload(ctx: APIContext) {
  return downloads.take(clientIp(ctx));
}

/** Reject cross-site POSTs: the Origin header (when sent) must match this site. */
export function sameOrigin(ctx: APIContext): boolean {
  const origin = ctx.request.headers.get('origin');
  if (!origin) return ctx.request.headers.get('sec-fetch-site') !== 'cross-site';
  try {
    return new URL(origin).host === ctx.url.host;
  } catch {
    return false;
  }
}

const isSecure = (ctx: APIContext) =>
  ctx.url.protocol === 'https:' || (TRUST_PROXY && ctx.request.headers.get('x-forwarded-proto') === 'https');

export function startSession(ctx: APIContext, license: { id: string; displayKey: string | null; expiresAt: string | null }) {
  const token = createSessionToken({ kid: license.id, dk: license.displayKey, exp: license.expiresAt }, SESSION_SECRET!);
  ctx.cookies.set(COOKIE_NAME, token, cookieOptions(isSecure(ctx)) as AstroCookieSetOptions);
}

export function endSession(ctx: Pick<APIContext, 'cookies'>) {
  ctx.cookies.delete(COOKIE_NAME, { path: '/' });
}

export function readSession(ctx: Pick<APIContext, 'cookies'>) {
  if (!licensingEnabled) return null;
  return readSessionToken(ctx.cookies.get(COOKIE_NAME)?.value, SESSION_SECRET!);
}

// Short cache for the status endpoint only; downloads always re-check with Polar.
const statusCache = new Map<string, { at: number; result: Awaited<ReturnType<typeof polar.check>> }>();
const STATUS_TTL = 5 * 60 * 1000;

/**
 * Resolve the visitor's entitlement from their session cookie.
 * `fresh: true` always asks Polar (used for paid downloads and source).
 */
export async function entitlement(ctx: Pick<APIContext, 'cookies'>, { fresh = false } = {}) {
  const session = readSession(ctx);
  if (!session) return { unlocked: false as const, state: null, session: null };
  const cached = statusCache.get(session.kid);
  let result = !fresh && cached && Date.now() - cached.at < STATUS_TTL ? cached.result : null;
  if (!result) {
    result = await polar.check(session.kid);
    if (result.state === 'granted' || ['revoked', 'disabled', 'expired', 'wrong_product', 'not_found'].includes(result.state)) {
      statusCache.set(session.kid, { at: Date.now(), result });
    }
  }
  if (result.state === 'granted') return { unlocked: true as const, state: 'granted' as const, session, license: result.license };
  // Polar unreachable: don't lock people out on a transient error for the status view,
  // but never serve paid files without a fresh positive answer.
  if (result.state === 'unavailable' || result.state === 'rate_limited' || result.state === 'misconfigured') {
    return { unlocked: !fresh, state: result.state, session, transient: true };
  }
  endSession(ctx);
  return { unlocked: false as const, state: result.state, session };
}

export const message = (state: keyof typeof STATE_MESSAGES) => STATE_MESSAGES[state];

export function json(body: unknown, init: ResponseInit = {}) {
  return new Response(JSON.stringify(body), {
    ...init,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...(init.headers || {}) },
  });
}
