/**
 * Registry items in the shadcn/ui format (https://ui.shadcn.com/schema/registry-item.json).
 * Pure functions: the server route, the agent skill and the tests all build on these.
 *
 * Names: icons and unique icons use their own name (`copy`, `egg-chick`; the two sets never share a
 * name), social icons `social-<name>`, loaders `loader-<name>`, effects `effect-<name>`.
 * Files land in `lib/morpcons/<pack>/<name>.js` and import the engine from
 * the `morpcons` package, so a copied item registers into the same engine as the components.
 */

export const KINDS = {
  icon: { dir: 'icons', prefix: '' },
  unique: { dir: 'unique', prefix: '' },
  social: { dir: 'social', prefix: 'social-' },
  loader: { dir: 'loaders', prefix: 'loader-' },
  effect: { dir: 'effects', prefix: 'effect-' },
};

const IMPORTS = {
  '../core.js': 'morpcons/core',
  '../shapes.js': 'morpcons/shapes',
  '../loader.js': 'morpcons/loader',
  '../text.js': 'morpcons/text',
};

/** Point the package-internal relative imports at the published `morpcons` entry points. */
export function rewriteImports(source) {
  const out = source.replace(/from\s+(['"])(\.\.\/[\w-]+\.js)\1/g, (m, q, path) => {
    if (!IMPORTS[path]) throw new Error(`Unknown import "${path}" in registry source`);
    return `from ${q}${IMPORTS[path]}${q}`;
  });
  if (/from\s+['"]\.\.?\//.test(out)) throw new Error('Registry source still has a relative import');
  return out;
}

/** The one-line description from the file's `@mc-source` header comment. */
export function describe(source) {
  const m = /\/\*\*\s*@mc-source\s+(.+?)\s*\*\//.exec(source);
  return m ? m[1].trim() : '';
}

export const registryName = (kind, name) => KINDS[kind].prefix + name;
export const filePath = (kind, name) => `lib/morpcons/${KINDS[kind].dir}/${name}.js`;

/** Parse a registry name back into { kind, name }. Unprefixed names are `icon` (callers also check the unique pack). */
export function parseName(full) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(full)) return null;
  for (const kind of ['social', 'loader', 'effect']) {
    const p = KINDS[kind].prefix;
    if (full.startsWith(p)) return { kind, name: full.slice(p.length) };
  }
  return { kind: 'icon', name: full };
}

/** Public, source-free metadata for one item (used by the index, the skill and the MCP server). */
export function itemMeta(kind, def, source = '') {
  const meta = {
    name: registryName(kind, def.name),
    kind,
    id: def.name,
    title: def.title,
    description: describe(source),
    category: def.category,
    tier: def.tier === 'free' ? 'free' : 'pro',
    tags: def.tags ?? [],
  };
  if (def.states) meta.states = def.states;
  if (kind === 'effect') meta.samples = (def.samples ?? []).map(String);
  return meta;
}

/** Usage snippet for docs, the skill and the MCP server. */
export function usage(meta, { from = 'package' } = {}) {
  const mod = from === 'package' ? `morpcons/${KINDS[meta.kind].dir}/${meta.id}` : `@/${filePath(meta.kind, meta.id).replace(/\.js$/, '')}`;
  if (meta.kind === 'icon' || meta.kind === 'unique' || meta.kind === 'social') {
    const s = meta.states ?? ['idle'];
    const state = s.length > 1 ? `{on ? '${s[1]}' : '${s[0]}'}` : `"${s[0]}"`;
    const stroke = meta.kind === 'social' ? ' strokeWidth={0}' : '';
    return `import { MorpCon } from 'morpcons/react';\nimport '${mod}';\n\n<MorpCon name="${meta.id}" state=${state}${stroke} />`;
  }
  if (meta.kind === 'loader') return `import { MorpLoader } from 'morpcons/react';\nimport '${mod}';\n\n<MorpLoader name="${meta.id}" title="Loading" />`;
  const v = meta.samples?.[0] ?? 'Hello';
  const value = /^-?\d+(\.\d+)?$/.test(v) ? `{${v}}` : `"${v}"`;
  return `import { MorpText } from 'morpcons/react';\nimport '${mod}';\n\n<MorpText effect="${meta.id}" value=${value} />`;
}

/** A full registry item, including the rewritten source. */
export function registryItem(kind, def, source) {
  const meta = itemMeta(kind, def, source);
  const path = filePath(kind, def.name);
  return {
    $schema: 'https://ui.shadcn.com/schema/registry-item.json',
    name: meta.name,
    type: 'registry:file',
    title: meta.title,
    description: meta.description || meta.title,
    dependencies: ['morpcons'],
    files: [{ path, type: 'registry:file', target: path, content: rewriteImports(source) }],
    docs: `Import the file once, then use it by name:\n\n${usage(meta, { from: 'local' })}`,
    meta: { kind, id: meta.id, tier: meta.tier, category: meta.category, tags: meta.tags, ...(meta.states && { states: meta.states }), ...(meta.samples && { samples: meta.samples }) },
  };
}

/** The registry index (`/r/index.json`): every item's metadata, no source. */
export function registryIndex(items, homepage) {
  return {
    $schema: 'https://ui.shadcn.com/schema/registry.json',
    name: 'morpcons',
    homepage,
    items: items.map(({ name, title, description, ...meta }) => ({ name, type: 'registry:file', title, description: description || title, meta })),
  };
}
