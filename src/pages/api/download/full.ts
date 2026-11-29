import type { APIRoute } from 'astro';
import { createReadStream, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { Readable } from 'node:stream';
import { MG_PRIVATE_DIR } from 'astro:env/server';
import { VERSION } from 'motivegrids/core';
import { entitlement, json, licensingEnabled, message, takeDownload } from '../../../lib/server/license';

export const prerender = false;

/** Streams the full release ZIP after a fresh entitlement check with Polar. */
export const GET: APIRoute = async (ctx) => {
  if (!licensingEnabled) return json({ ok: false, code: 'not_configured', message: 'License unlock is not configured on this deployment yet.' }, { status: 503 });
  const limit = takeDownload(ctx);
  if (!limit.allowed) return json({ ok: false, code: 'rate_limited', message: message('rate_limited') }, { status: 429, headers: { 'Retry-After': String(limit.retryAfter) } });

  const ent = await entitlement(ctx, { fresh: true });
  if (!ent.unlocked) {
    return json({ ok: false, code: ent.state ?? 'locked', message: ent.state ? message(ent.state) : 'Unlock the Library with your license key first.' }, { status: 403 });
  }

  const filename = `motivegrids-full-${VERSION}.zip`;
  const file = resolve(process.cwd(), MG_PRIVATE_DIR, filename);
  let size: number;
  try {
    size = statSync(file).size;
  } catch {
    return json({ ok: false, code: 'missing_release', message: 'The release file is not available on this server yet.' }, { status: 503 });
  }
  const stream = Readable.toWeb(createReadStream(file)) as unknown as ReadableStream;
  return new Response(stream, {
    headers: {
      'Content-Type': 'application/zip',
      'Content-Length': String(size),
      'Content-Disposition': `attachment; filename="${filename}"`,
      'Cache-Control': 'private, no-store',
    },
  });
};
