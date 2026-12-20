import type { APIRoute, GetStaticPaths } from 'astro';
import { allMeta, buildItem, findItem } from '../../lib/registry-data';

/** One registry item in shadcn/ui format, prerendered for every icon, loader and effect. */
export const getStaticPaths: GetStaticPaths = () => allMeta().map((m) => ({ params: { name: m.name } }));

export const GET: APIRoute = ({ params }) => {
  const item = findItem(String(params.name ?? ''));
  if (!item) return new Response(JSON.stringify({ error: 'not_found' }), { status: 404 });
  return new Response(JSON.stringify(buildItem(item)), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
