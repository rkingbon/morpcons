import type { APIRoute } from 'astro';
import { allMeta } from '../lib/registry-data';
import { skillMarkdown } from '../lib/skill.js';
import { site as siteInfo } from '../lib/site';

/** The MorpCons agent skill (SKILL.md), generated from the catalog at build time. */
export const GET: APIRoute = ({ site }) =>
  new Response(skillMarkdown(allMeta(), { site: site?.origin ?? '', version: siteInfo.version }), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
