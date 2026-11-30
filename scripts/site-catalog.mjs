// @ts-check
import { fileURLToPath } from 'node:url';
import { rolldown } from 'rolldown';
import { icons } from 'morpcons/icons';
import { unique } from 'morpcons/unique';
import { social } from 'morpcons/social';
import { loaders } from 'morpcons/loaders';
import { effects } from 'morpcons/effects';

const packs = { icons, unique, social, loaders, effects };
const paidId = 'virtual:morpcons-paid';
const freePrefix = 'virtual:morpcons-free/';

export const privateCatalogPaths = Object.entries(packs).flatMap(([pack, definitions]) => [
  `**/morpcons/src/${pack}/index.js`,
  ...definitions.filter((definition) => definition.tier === 'paid')
    .map(({ name }) => `**/morpcons/src/${pack}/${name}.js`),
]);

/** @returns {import('vite').Plugin} */
export function siteCatalog() {
  let paidBundles;
  return {
    name: 'morpcons-site-catalog',
    resolveId(id) {
      if (id === paidId || id.startsWith(freePrefix)) return '\0' + id;
    },
    async load(id, options) {
      if (id.startsWith('\0' + freePrefix)) {
        const pack = /** @type {keyof typeof packs} */ (id.slice(freePrefix.length + 1));
        if (!Object.hasOwn(packs, pack)) this.error(`Unknown catalog pack: ${pack}`);
        return packs[pack].filter((definition) => definition.tier === 'free')
          .map(({ name }) => `import ${JSON.stringify(`morpcons/${pack}/${name}`)};`).join('\n');
      }
      if (id !== '\0' + paidId) return;
      if (!options?.ssr) this.error('Paid catalog bundles are server-only.');
      const paidPacks = Object.entries(packs).filter(([, items]) => items.some(({ tier }) => tier === 'paid'));
      paidBundles ??= Promise.all(paidPacks.map(async ([pack, definitions]) => {
        const entry = 'morpcons-paid-entry';
        const modules = definitions.filter((definition) => definition.tier === 'paid').map(({ name }) =>
          fileURLToPath(new URL(`../packages/morpcons/src/${pack}/${name}.js`, import.meta.url)));
        const input = modules.map((path, index) => `import item${index} from ${JSON.stringify(path)};`).join('\n');
        const bundle = await rolldown({
          input: entry,
          plugins: [{
            name: 'morpcons-paid-entry',
            resolveId(id) { if (id === entry) return '\0' + entry; },
            load(id) {
              if (id === '\0' + entry) return `${input}\nexport default [${modules.map((_, i) => `item${i}`).join(',')}];`;
            },
          }],
        });
        try {
          const { output } = await bundle.generate({ format: 'es', minify: true, codeSplitting: false });
          return [pack, output[0].code];
        } finally {
          await bundle.close();
        }
      }));
      return `export default ${JSON.stringify(Object.fromEntries(await paidBundles))};`;
    },
  };
}
