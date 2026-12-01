#!/usr/bin/env node
/**
 * Builds the public npm package into dist-npm/: the engine, components, web components,
 * CLI, types, and only the FREE icons, unique icons, loaders and text effects.
 *
 * Pro items are not in the npm package. Each one is replaced by a tiny stub that throws a
 * helpful error at import time (no source, no paths) telling the developer to install it
 * with their license key: `npx morpcons add <name>` or the shadcn registry.
 *
 *   node scripts/build-npm.mjs        (npm run release:npm runs this, then publishes dist-npm/)
 */
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pkgDir = join(root, 'packages/morpcons');
const out = join(root, 'dist-npm');

const PACKS = [
  { dir: 'icons', list: 'icons', what: 'MorpCon', prefix: '' },
  { dir: 'unique', list: 'unique', what: 'Unique MorpCon', prefix: '' },
  { dir: 'social', list: 'social', what: 'social media icon', prefix: '' },
  { dir: 'loaders', list: 'loaders', what: 'loader', prefix: 'loader-' },
  { dir: 'effects', list: 'effects', what: 'text effect', prefix: 'effect-' },
];
const RESERVED = new Set('break case catch class const continue debugger default delete do else enum export extends false finally for function if implements import in instanceof interface let new null package private protected public return static super switch this throw true try typeof var void while with yield await arguments eval'.split(' '));
const ident = (f) => {
  const base = f.replace(/\.js$/, '').replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase());
  const safe = /^[a-z]/.test(base) ? base : `i${base}`;
  return RESERVED.has(safe) ? `${safe}Icon` : safe;
};

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
for (const f of ['types', 'bin', 'README.md', 'LICENSE.md']) cpSync(join(pkgDir, f), join(out, f), { recursive: true });
// Engine and wrappers: everything in src/ except the item folders, which are filtered below.
for (const f of readdirSync(join(pkgDir, 'src'))) {
  if (PACKS.some((p) => p.dir === f)) continue;
  cpSync(join(pkgDir, 'src', f), join(out, 'src', f), { recursive: true });
}

const summary = [];
for (const p of PACKS) {
  const srcDir = join(pkgDir, 'src', p.dir);
  if (!existsSync(srcDir)) continue;
  mkdirSync(join(out, 'src', p.dir), { recursive: true });
  const files = readdirSync(srcDir).filter((f) => f.endsWith('.js') && f !== 'index.js').sort();
  const free = [];
  let pro = 0;
  for (const f of files) {
    const def = (await import(pathToFileURL(join(srcDir, f)).href)).default;
    const name = f.slice(0, -3);
    if (def.tier === 'free') {
      cpSync(join(srcDir, f), join(out, 'src', p.dir, f));
      free.push(f);
    } else {
      pro++;
      writeFileSync(
        join(out, 'src', p.dir, f),
        `// "${name}" is a Pro ${p.what}. Its source isn't in the npm package.\n` +
          `throw new Error(${JSON.stringify(`[morpcons] "${name}" is a Pro ${p.what}. Install it with your license key: MORPCONS_LICENSE_KEY=<key> npx morpcons add ${p.prefix}${name} — see the MorpCons docs, "CLI".`)});\n`,
      );
    }
  }
  const ids = free.map(ident);
  writeFileSync(
    join(out, 'src', p.dir, 'index.js'),
    `/**\n * Every free ${p.what} in the npm package. Pro items install with your license key\n * (npx morpcons add <name>). Importing this file registers all of these.\n */\n` +
      `${free.map((f, i) => `import ${ids[i]} from './${f}';`).join('\n')}\n\nexport { ${ids.join(', ')} };\n\nexport const ${p.list} = [${ids.join(', ')}];\n\nexport default ${p.list};\n`,
  );
  summary.push(`${p.dir}: ${free.length} free, ${pro} Pro stubs`);
}

// package.json without dev-only scripts (the release check runs before this build).
const pkg = JSON.parse(readFileSync(join(pkgDir, 'package.json'), 'utf8'));
// The workspace package is private so it can never be published with Pro source by accident.
delete pkg.private;
delete pkg.scripts;
writeFileSync(join(out, 'package.json'), JSON.stringify(pkg, null, 2) + '\n');

// Safety net: no Pro definition may remain anywhere in the output.
const leaks = [];
const walk = (d) => {
  for (const f of readdirSync(d, { withFileTypes: true })) {
    const p = join(d, f.name);
    if (f.isDirectory()) walk(p);
    else if (f.name.endsWith('.js') && /tier:\s*'(paid|pro)'/.test(readFileSync(p, 'utf8'))) leaks.push(p);
  }
};
walk(join(out, 'src'));
if (leaks.length) {
  console.error(`✗ Pro source found in the npm build:\n  ${leaks.join('\n  ')}`);
  process.exit(1);
}
console.log(`Built dist-npm/ (morpcons@${pkg.version}): ${summary.join('; ')}. No Pro source included.`);
