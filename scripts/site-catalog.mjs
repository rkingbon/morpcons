// @ts-check
import { icons } from 'morpcons/icons';
import { social } from 'morpcons/social';
import { loaders } from 'morpcons/loaders';
import { effects } from 'morpcons/effects';
import * as featured from '../src/lib/featured.js';

const packs = { icons, social, loaders, effects };
const prefix = 'virtual:morpcons-featured/';

/**
 * `virtual:morpcons-featured/<pack>` registers only that pack's featured items (src/lib/featured.js),
 * so the homepage, docs and decorative scripts stay light. The library imports whole packs.
 * @returns {import('vite').Plugin}
 */
export function siteCatalog() {
  return {
    name: 'morpcons-site-catalog',
    resolveId(id) {
      if (id.startsWith(prefix)) return '\0' + id;
    },
    load(id) {
      if (!id.startsWith('\0' + prefix)) return;
      const pack = /** @type {keyof typeof packs} */ (id.slice(prefix.length + 1));
      if (!Object.hasOwn(packs, pack)) this.error(`Unknown catalog pack: ${pack}`);
      const names = new Set(featured[pack]);
      return packs[pack].filter(({ name }) => names.has(name))
        .map(({ name }) => `import ${JSON.stringify(`morpcons/${pack}/${name}`)};`).join('\n');
    },
  };
}
