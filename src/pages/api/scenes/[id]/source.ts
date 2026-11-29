import type { APIRoute } from 'astro';
import { entitlement, json, licensingEnabled, message, takeDownload } from '../../../../lib/server/license';

export const prerender = false;

// Raw scene sources are bundled into the *server* build only (dist/server), never into dist/client.
const raw = import.meta.glob('../../../../../packages/motivegrids/src/scenes/*.js', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const mods = import.meta.glob('../../../../../packages/motivegrids/src/scenes/*.js', { import: 'default', eager: true }) as Record<string, { id: string; tier: string } | undefined>;

const byId = new Map<string, { source: string; tier: string }>();
for (const [path, def] of Object.entries(mods)) {
  if (!def || !def.id) continue;
  byId.set(def.id, { source: raw[path], tier: def.tier });
}

/** Rewrite package-relative imports so the file works when dropped into a project that has `motivegrids` installed. */
const asDropIn = (src: string) =>
  src.replace(/from '\.\.\/core\.js'/g, "from 'motivegrids/core'").replace(/from '\.\.\/anim\.js'/g, "from 'motivegrids/anim'");

export const GET: APIRoute = async (ctx) => {
  const entry = byId.get(String(ctx.params.id));
  if (!entry) return json({ ok: false, code: 'not_found' }, { status: 404 });

  if (entry.tier !== 'free') {
    if (!licensingEnabled) return json({ ok: false, code: 'not_configured', message: 'License unlock is not configured on this deployment yet.' }, { status: 503 });
    const limit = takeDownload(ctx);
    if (!limit.allowed) return json({ ok: false, code: 'rate_limited', message: message('rate_limited') }, { status: 429, headers: { 'Retry-After': String(limit.retryAfter) } });
    const ent = await entitlement(ctx, { fresh: true });
    if (!ent.unlocked) {
      const code = ent.state ?? 'locked';
      return json({ ok: false, code, message: ent.state ? message(ent.state) : 'Unlock the Library with your license key first.' }, { status: 403 });
    }
  }

  const filename = `${ctx.params.id}.js`;
  const body = asDropIn(entry.source);
  if (ctx.url.searchParams.get('download') === '1') {
    return new Response(body, {
      headers: {
        'Content-Type': 'text/javascript; charset=utf-8',
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Cache-Control': 'private, no-store',
      },
    });
  }
  return json({ ok: true, id: ctx.params.id, filename, source: body });
};
