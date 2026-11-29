import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

const slugify = (s: string) => s.toLowerCase().replace(/[`*_]/g, '').replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '-');
const strip = (md: string) => md.replace(/```[\s\S]*?```/g, ' ').replace(/[#>*_`|[\]()-]/g, ' ').replace(/\s+/g, ' ');

/** Prerendered search index for the docs. */
export const GET: APIRoute = async () => {
  const entries = await getCollection('docs');
  const docs = entries.map((e) => {
    const body = e.body ?? '';
    const headings = [...body.matchAll(/^#{2,3}\s+(.+)$/gm)].map((m) => ({ text: m[1].replace(/`/g, ''), slug: slugify(m[1]) }));
    return { href: e.id === 'index' ? '/docs' : `/docs/${e.id}`, title: e.data.title, group: e.data.group, text: `${e.data.description} ${strip(body)}`.slice(0, 6000), headings };
  });
  return new Response(JSON.stringify(docs), { headers: { 'Content-Type': 'application/json' } });
};
