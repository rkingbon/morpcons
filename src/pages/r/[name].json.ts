import type { APIRoute } from 'astro';
import { buildItem, findItem } from '../../lib/registry-data';
import { bearer, checkKey } from '../../lib/server/registry';

export const prerender = false;

const send = (body: unknown, status = 200, headers: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', ...headers } });

/**
 * One registry item in shadcn/ui format. Free items are public; Pro items need
 * `Authorization: Bearer <license key>`, checked with Polar (rate limited, never logged).
 */
export const GET: APIRoute = async (ctx) => {
  const item = findItem(String(ctx.params.name ?? ''));
  if (!item) return send({ error: 'not_found', message: `No MorpCons item named "${ctx.params.name}". See /r/index.json.` }, 404);

  if (item.free) return send(buildItem(item), 200, { 'Cache-Control': 'public, max-age=3600' });

  const check = await checkKey(ctx, bearer(ctx));
  if (!check.ok) {
    const headers: Record<string, string> = { 'Cache-Control': 'no-store' };
    if (check.status === 401) headers['WWW-Authenticate'] = 'Bearer realm="morpcons"';
    if (check.retryAfter) headers['Retry-After'] = String(check.retryAfter);
    return send({ error: check.code, message: check.message }, check.status, headers);
  }
  return send(buildItem(item), 200, { 'Cache-Control': 'private, no-store', Vary: 'Authorization' });
};
