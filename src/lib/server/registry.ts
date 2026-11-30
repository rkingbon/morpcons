/**
 * License-key checks for Pro registry items (`/r/<name>.json`).
 */
import { createHash } from 'node:crypto';
import type { APIContext } from 'astro';
import { clientIp, licensingEnabled, polar, takeUnlockAttempt } from './license';
import { createRateLimiter } from './ratelimit.js';

/* ---------- license keys for Pro items ---------- */

// Validated keys are remembered by hash for 10 minutes so `morpcons add a b c …` makes one Polar call.
const granted = new Map<string, number>();
const GRANT_TTL = 10 * 60 * 1000;
// Pro item fetches per IP: generous for installing many items, still bounded.
const fetches = createRateLimiter({ limit: 300, windowMs: 10 * 60 * 1000 });

export function bearer(ctx: APIContext): string {
  const h = ctx.request.headers.get('authorization') ?? '';
  const m = /^Bearer\s+(.+)$/i.exec(h.trim());
  return m ? m[1].trim() : '';
}

export type KeyCheck = { ok: true } | { ok: false; status: number; code: string; message: string; retryAfter?: number };

/** Check a raw license key from the Authorization header. The key is never stored or logged. */
export async function checkKey(ctx: APIContext, key: string): Promise<KeyCheck> {
  if (!key) return { ok: false, status: 401, code: 'key_required', message: 'This is a Pro item. Set MORPCONS_LICENSE_KEY to your license key (sent as "Authorization: Bearer <key>").' };
  if (!licensingEnabled) return { ok: false, status: 503, code: 'not_configured', message: 'License checks are not configured on this site yet.' };
  const lim = fetches.take(clientIp(ctx));
  if (!lim.allowed) return { ok: false, status: 429, code: 'rate_limited', message: 'Too many requests. Please wait a few minutes.', retryAfter: lim.retryAfter };

  const hash = createHash('sha256').update(key).digest('hex');
  const at = granted.get(hash);
  if (at && Date.now() - at < GRANT_TTL) return { ok: true };

  // Unknown key: counts as an unlock attempt, so key guessing is rate limited like the Library dialog.
  const attempt = takeUnlockAttempt(ctx);
  if (!attempt.allowed) return { ok: false, status: 429, code: 'rate_limited', message: 'Too many key attempts. Please wait a few minutes.', retryAfter: attempt.retryAfter };
  const result = await polar.validate(key);
  if (result.state === 'granted') {
    granted.set(hash, Date.now());
    if (granted.size > 5000) granted.delete(granted.keys().next().value!);
    return { ok: true };
  }
  const status = ({ invalid_format: 401, rate_limited: 429, unavailable: 502, misconfigured: 503 } as Record<string, number>)[result.state] ?? 403;
  return { ok: false, status, code: result.state, message: messageFor(result.state) };
}

const messageFor = (state: string) =>
  ({
    invalid_format: "That doesn't look like a license key. Copy it again from your Polar customer portal.",
    not_found: 'License key not found. Check MORPCONS_LICENSE_KEY.',
    expired: 'This license key has expired.',
    revoked: 'This license key has been revoked.',
    disabled: 'This license key has been disabled.',
    wrong_product: 'This key is for a different product.',
    rate_limited: 'Too many attempts. Please wait a few minutes.',
    unavailable: "Couldn't reach the license server. Try again shortly.",
    misconfigured: 'License checks are temporarily unavailable.',
  })[state] ?? 'License check failed.';
