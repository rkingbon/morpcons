/**
 * Site catalog — derived directly from the package's scene definitions so the
 * Library, detail pages and docs always reflect what is actually implemented.
 */
import { scenes } from 'motivegrids/scenes';

export type Field = {
  key: string; label: string; type: 'number' | 'text' | 'select' | 'boolean';
  default: unknown; min?: number; max?: number; step?: number; unit?: string;
  options?: Array<{ value: string; label: string } | string>;
};
export type SceneDef = {
  id: string; title: string; industry: string; tier: 'free' | 'paid'; summary: string; description: string;
  tags: string[]; duration: number; staticTime: number; viewBox: [number, number]; fields: Field[]; labels: Record<string, string>;
};

export const industries = [
  { id: 'aquaculture', name: 'Aquaculture', blurb: 'Ponds, feeding and water quality.' },
  { id: 'real-estate', name: 'Real Estate', blurb: 'Listings, maps and lead pipelines.' },
  { id: 'healthcare', name: 'Healthcare', blurb: 'Booking and patient flow.' },
  { id: 'education', name: 'Education', blurb: 'Progress and credentials.' },
  { id: 'ecommerce', name: 'Ecommerce', blurb: 'Orders and inventory.' },
  { id: 'logistics', name: 'Logistics', blurb: 'Routes and proof of delivery.' },
] as const;

export const industryName = (id: string) => industries.find((i) => i.id === id)?.name ?? id;

export const catalog: SceneDef[] = (scenes as unknown as SceneDef[]).slice();
export const sceneIndex = (id: string) => catalog.findIndex((s) => s.id === id);
export const code = (id: string) => `MG-${String(sceneIndex(id) + 1).padStart(2, '0')}`;
export const freeScenes = catalog.filter((s) => s.tier === 'free');
export const paidScenes = catalog.filter((s) => s.tier !== 'free');
export const getSceneDef = (id: string) => catalog.find((s) => s.id === id);

export function related(id: string, n = 3) {
  const me = getSceneDef(id);
  if (!me) return [];
  const same = catalog.filter((s) => s.id !== id && s.industry === me.industry);
  const others = catalog.filter((s) => s.id !== id && s.industry !== me.industry && s.tags.some((t) => me.tags.includes(t)));
  const rest = catalog.filter((s) => s.id !== id && !same.includes(s) && !others.includes(s));
  return [...same, ...others, ...rest].slice(0, n);
}

/** camelCase import name for a scene id: pond-health → pondHealth */
export const importName = (id: string) => id.replace(/-([a-z])/g, (_, c) => c.toUpperCase());

/** Example data object (field defaults) as pretty JS. */
export function exampleData(def: SceneDef) {
  const lines = def.fields.map((f) => `  ${f.key}: ${JSON.stringify(f.default)},`);
  return `{\n${lines.join('\n')}\n}`;
}
