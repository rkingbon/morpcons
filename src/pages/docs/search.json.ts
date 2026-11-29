import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { catalog, industryName } from '../../lib/catalog';

const slugify = (s: string) => s.toLowerCase().replace(/[`*_]/g, '').replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '-');
const strip = (md: string) => md.replace(/```[\s\S]*?```/g, ' ').replace(/[#>*_`|[\]()-]/g, ' ').replace(/\s+/g, ' ');

/** Prerendered search index for the docs. */
export const GET: APIRoute = async () => {
  const entries = await getCollection('docs');
  const docs = entries.map((e) => {
    const body = e.body ?? '';
    const headings = [...body.matchAll(/^#{2,3}\s+(.+?)(?:\s+\{#([\w-]+)\})?$/gm)].map((m) => ({ text: m[1].replace(/`/g, ''), slug: m[2] ?? slugify(m[1]) }));
    return { href: e.id === 'index' ? '/docs' : `/docs/${e.id}`, title: e.data.title, group: e.data.group, text: `${e.data.description} ${strip(body)}`.slice(0, 6000), headings };
  });
  docs.push({
    href: '/docs/scenes',
    title: 'Scene reference',
    group: 'Reference',
    text: catalog.map((s) => `${s.title} ${industryName(s.industry)} ${s.summary} ${s.fields.map((f) => f.key + ' ' + f.label).join(' ')} ${Object.keys(s.labels).join(' ')}`).join(' '),
    headings: catalog.map((s) => ({ text: s.title, slug: s.id })),
  });
  return new Response(JSON.stringify(docs), { headers: { 'Content-Type': 'application/json' } });
};
