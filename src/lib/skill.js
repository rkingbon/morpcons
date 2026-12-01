/** Builds the MorpCons agent skill (SKILL.md) from the catalog. Pure: used by /skill.md and tests. */

const byCategory = (items) => {
  const map = new Map();
  for (const it of items) {
    if (!map.has(it.category)) map.set(it.category, []);
    map.get(it.category).push(it);
  }
  return map;
};
const pro = (it) => (it.tier === 'pro' ? ' (Pro)' : '');

export function skillMarkdown(items, { site = '', version = '' } = {}) {
  const icons = items.filter((i) => i.kind === 'icon');
  const uniques = items.filter((i) => i.kind === 'unique');
  const social = items.filter((i) => i.kind === 'social');
  const loaders = items.filter((i) => i.kind === 'loader');
  const effects = items.filter((i) => i.kind === 'effect');
  const L = [];
  L.push('---');
  L.push('name: morpcons');
  L.push('description: Use MorpCons animated icons, loaders and text effects in React, Vue, plain HTML or JavaScript. Use when adding an icon that changes state (copy→done, menu→close, play→pause, like, bookmark, theme toggle), a loading spinner, or an animated number or text (counters, odometers, scramble, typewriter), or when the project imports "morpcons".');
  L.push('---');
  L.push('');
  L.push(`# MorpCons${version ? ` ${version}` : ''}`);
  L.push('');
  L.push(`MorpCons are SVG icons that morph between named states instead of swapping. Set the state; the icon animates. There are ${icons.length} icons, ${uniques.length} unique icons (objects that transform into other objects), ${loaders.length} loaders and ${effects.length} text effects.${site ? ` Docs: ${site}/docs` : ''}`);
  L.push('');
  L.push('## Rules');
  L.push('');
  L.push('- Install with `npm install morpcons` (it contains the free items). Import each item you use once (side-effect import), then refer to it by name.');
  L.push('- Pro items are not in the npm package: copy them in with `MORPCONS_LICENSE_KEY=… npx morpcons add <name>` and import the copied file (e.g. `@/lib/morpcons/icons/<name>`).');
  L.push('- Drive icons with the `state` prop using the state names listed below. Never animate them yourself.');
  L.push('- Icons, loaders and effects inherit `currentColor` and font styles; style them like text.');
  L.push('- A MorpCon is decorative by default. When it is the only content of a button, put `aria-label` on the button.');
  L.push('- Give loaders an accessible name: `title` in React/Vue, `label` on `<morp-loader>`. Text effects keep a screen-reader copy of the real value automatically.');
  L.push('- Items marked (Pro) need a MorpCons license. If the project has no license, use a free item.');
  L.push('- Only use names from the lists below. Do not invent icon names or states.');
  L.push('');
  L.push('## Icons');
  L.push('');
  L.push('```jsx');
  L.push("import { MorpCon } from 'morpcons/react';   // or 'morpcons/vue'");
  L.push("import 'morpcons/icons/copy';");
  L.push('');
  L.push("<button aria-label=\"Copy\" onClick={copy}><MorpCon name=\"copy\" state={copied ? 'done' : 'idle'} /></button>");
  L.push('```');
  L.push('');
  L.push('Props: `name`, `state`, `size` (24), `strokeWidth` (2), `color`, `duration` (ms), `title` (accessible name), `trigger` ("click" or "hover" to cycle states without managing state). Web component: `<morp-con name="copy" state="idle"></morp-con>` after `import \'morpcons\'`. Plain JS: `createMorpCon(el, { name, state })` returns a controller with `.setState()`.');
  L.push('');
  L.push('Format: `name: state, state, …`. The first state is the default.');
  for (const [cat, list] of byCategory(icons)) {
    L.push('');
    L.push(`### ${cat}`);
    L.push('');
    for (const it of list) L.push(`- \`${it.id}\`: ${(it.states ?? []).join(', ')}${pro(it)}`);
  }
  if (uniques.length) {
    L.push('');
    L.push('## Unique icons');
    L.push('');
    L.push("Unique icons transform into a different object (egg → chick, envelope → paper plane). Use them for moments worth celebrating: success screens, onboarding, empty states, launches. They work exactly like icons; import them from `morpcons/unique/<name>`:");
    L.push('');
    L.push('```jsx');
    L.push("import { MorpCon } from 'morpcons/react';");
    L.push("import 'morpcons/unique/egg-chick';");
    L.push('');
    L.push("<MorpCon name=\"egg-chick\" state={hatched ? 'chick' : 'egg'} />");
    L.push('```');
    for (const [cat, list] of byCategory(uniques)) {
      L.push('');
      L.push(`### ${cat}`);
      L.push('');
      for (const it of list) L.push(`- \`${it.id}\`: ${(it.states ?? []).join(', ')}${pro(it)}`);
    }
  }
  L.push('');
  if (social.length) {
    L.push('## Social media icons');
    L.push('');
    L.push('Import from `morpcons/social/<name>` and use `strokeWidth={0}` in React, `:stroke-width="0"` in Vue or `stroke-width="0"` in HTML to preserve the filled logo shape.');
    L.push('');
    for (const it of social) L.push(`- \`${it.id}\`: ${it.states.join(', ')} (registry: \`${it.name}\`)`);
    L.push('');
  }
  L.push('## Loaders');
  L.push('');
  L.push('```jsx');
  L.push("import { MorpLoader } from 'morpcons/react';");
  L.push("import 'morpcons/loaders/ring';");
  L.push('');
  L.push('<MorpLoader name="ring" title="Loading" />');
  L.push('```');
  L.push('');
  L.push('Props: `name`, `size`, `strokeWidth`, `color`, `speed`, `paused`, `title`. Web component: `<morp-loader name="ring" label="Loading"></morp-loader>`.');
  L.push('');
  for (const it of loaders) L.push(`- \`${it.id}\`: ${it.description || it.title}${pro(it)}`);
  L.push('');
  L.push('## Text effects');
  L.push('');
  L.push('```jsx');
  L.push("import { MorpText } from 'morpcons/react';");
  L.push("import 'morpcons/effects/roll';");
  L.push('');
  L.push("<MorpText effect=\"roll\" value={total} format={{ style: 'currency', currency: 'USD' }} />");
  L.push('```');
  L.push('');
  L.push('Props: `effect`, `value`, `duration`, `stagger`, `format` (Intl.NumberFormat options or a function), `locale`. The text animates whenever `value` changes. Web component: `<morp-text effect="count" value="42"></morp-text>`. Number effects: count, roll, flip, slot, ticker, segment.');
  L.push('');
  for (const it of effects) L.push(`- \`${it.id}\`: ${it.description || it.title}${pro(it)}`);
  L.push('');
  L.push('## Source files instead of the package');
  L.push('');
  L.push(`To copy an item into the project as an editable file, run \`npx morpcons add copy loader-ring effect-roll\`. Pro items need \`MORPCONS_LICENSE_KEY\` in the environment.${site ? ` The shadcn registry lives at ${site}/r/{name}.json.` : ''}`);
  L.push('');
  return L.join('\n');
}
