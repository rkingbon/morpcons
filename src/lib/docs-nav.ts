import { getCollection } from 'astro:content';

export type NavItem = { slug: string; href: string; title: string; group: string; order: number; description: string };
export const groups = ['Start', 'Use', 'Customize', 'Reference', 'About'] as const;

/** Docs navigation: Markdown entries plus the generated Scene reference page. */
export async function docsNav(): Promise<NavItem[]> {
  const entries = await getCollection('docs');
  const items: NavItem[] = entries.map((e) => ({
    slug: e.id,
    href: e.id === 'index' ? '/docs' : `/docs/${e.id}`,
    title: e.data.title,
    group: e.data.group,
    order: e.data.order,
    description: e.data.description,
  }));
  items.push({
    slug: 'scenes',
    href: '/docs/scenes',
    title: 'Scene reference',
    group: 'Reference',
    order: 31,
    description: 'Data fields, labels and examples for every scene.',
  });
  return items.sort((a, b) => groups.indexOf(a.group as any) - groups.indexOf(b.group as any) || a.order - b.order);
}
