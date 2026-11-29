import type { APIRoute } from 'astro';
import { endSession, json, sameOrigin } from '../../../lib/server/license';

export const prerender = false;

/** Lock the Library again on this browser (clears the session cookie). */
export const POST: APIRoute = async (ctx) => {
  if (!sameOrigin(ctx)) return json({ ok: false, code: 'forbidden' }, { status: 403 });
  endSession(ctx);
  return json({ ok: true });
};
