import type { APIRoute } from 'astro';
import { allMeta } from '../../lib/registry-data';
import { registryIndex } from '../../lib/registry-core.js';

/** Registry index: every icon, loader and effect with its metadata (no source). Static. */
export const GET: APIRoute = ({ site }) =>
  new Response(JSON.stringify(registryIndex(allMeta(), site?.origin ?? '')), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
