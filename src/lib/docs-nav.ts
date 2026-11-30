import { getCollection } from 'astro:content';

export type NavItem = { slug: string; href: string; title: string; group: string; order: number; description: string };
export const groups = ['Begin', 'Build with', 'Look', 'Motion', 'Packs', 'Tools', 'Reference', 'About'] as const;

/** A free MorpCon shown next to each docs group (it morphs when the group is hovered). */
export const groupIcons: Record<(typeof groups)[number], string> = {
  Begin: 'play-pause',
  'Build with': 'add',
  Look: 'eye',
  Motion: 'theme',
  Packs: 'star',
  Tools: 'settings',
  Reference: 'menu',
  About: 'heart',
};

/** Docs navigation from the Markdown entries. */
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
  return items.sort((a, b) => groups.indexOf(a.group as any) - groups.indexOf(b.group as any) || a.order - b.order);
}
