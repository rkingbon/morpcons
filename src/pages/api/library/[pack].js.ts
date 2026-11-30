import type { APIRoute } from 'astro';
import bundles from 'virtual:morpcons-paid';
import { canViewPro } from '../../../lib/server/library';
import { json } from '../../../lib/server/license';

export const prerender = false;

export const GET: APIRoute = async (context) => {
  const { pack } = context.params;
  if (!pack || !Object.hasOwn(bundles, pack)) return json({ message: 'Pack not found.' }, { status: 404 });
  if (!(await canViewPro(context))) return json({ message: 'An active license is required.' }, { status: 403 });
  return new Response(bundles[pack], {
    headers: {
      'Content-Type': 'text/javascript; charset=utf-8',
      'Cache-Control': 'private, no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
};
