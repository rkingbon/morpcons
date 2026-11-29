import type { APIRoute } from 'astro';
import { json, licensingEnabled, message, polar, sameOrigin, startSession, takeUnlockAttempt } from '../../../lib/server/license';

export const prerender = false;

/** POST { key } → validates with Polar and starts a signed session. The key is never stored or logged. */
export const POST: APIRoute = async (ctx) => {
  if (!licensingEnabled) {
    return json({ ok: false, code: 'not_configured', message: 'License unlock is not configured on this deployment yet.' }, { status: 503 });
  }
  if (!sameOrigin(ctx)) return json({ ok: false, code: 'forbidden', message: 'Cross-site request blocked.' }, { status: 403 });

  const limit = takeUnlockAttempt(ctx);
  if (!limit.allowed) {
    return json(
      { ok: false, code: 'rate_limited', message: message('rate_limited'), retryAfter: limit.retryAfter },
      { status: 429, headers: { 'Retry-After': String(limit.retryAfter) } },
    );
  }

  let key: unknown;
  try {
    const body = await ctx.request.json();
    key = body?.key;
  } catch {
    return json({ ok: false, code: 'invalid_format', message: message('invalid_format') }, { status: 400 });
  }

  const result = await polar.validate(String(key ?? ''));
  if (result.state === 'granted' && result.license) {
    startSession(ctx, result.license);
    const { id: _id, ...publicLicense } = result.license;
    return json({ ok: true, code: 'granted', message: message('granted'), license: publicLicense });
  }
  const status = { invalid_format: 400, rate_limited: 429, unavailable: 502, misconfigured: 503 }[result.state as string] ?? 403;
  return json({ ok: false, code: result.state, message: message(result.state) }, { status });
};

