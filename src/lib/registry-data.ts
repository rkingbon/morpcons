/**
 * Registry data for `/r/*.json`, the agent skill and the MCP index. Item sources are read with
 * `?raw` and only reach build-time pages, never client assets.
 */
import { icons } from 'morpcons/icons';
import { loaders } from 'morpcons/loaders';
import { effects } from 'morpcons/effects';
import { social } from 'morpcons/social';
import { itemMeta, parseName, registryItem } from './registry-core.js';

const raw = {
  icon: import.meta.glob('/packages/morpcons/src/icons/*.js', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  social: import.meta.glob('/packages/morpcons/src/social/*.js', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  loader: import.meta.glob('/packages/morpcons/src/loaders/*.js', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  effect: import.meta.glob('/packages/morpcons/src/effects/*.js', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
};
const dirs = { icon: 'icons', social: 'social', loader: 'loaders', effect: 'effects' } as const;
const defs = { icon: icons, social, loader: loaders, effect: effects } as const;
type Kind = keyof typeof defs;

export const source = (kind: Kind, name: string) => raw[kind][`/packages/morpcons/src/${dirs[kind]}/${name}.js`];

/** Look up a registry name (`copy`, `loader-ring`, `effect-roll`). */
export function findItem(full: string) {
  const parsed = parseName(full);
  if (!parsed) return null;
  const kind = parsed.kind as Kind;
  const def = (defs[kind] as readonly any[] | undefined)?.find((d) => d.name === parsed.name);
  const src = def && source(kind, def.name);
  return def && src ? { kind, def, src } : null;
}

export const buildItem = (it: NonNullable<ReturnType<typeof findItem>>) => registryItem(it.kind, it.def, it.src);

export function allMeta() {
  return (Object.keys(defs) as Kind[]).flatMap((k) => (defs[k] as readonly any[]).map((d) => itemMeta(k, d, source(k, d.name) ?? '')));
}

