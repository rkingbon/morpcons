#!/usr/bin/env node
/**
 * Verifies, after `npm run build`, that nothing paid or secret is publicly served:
 *  - no readable scene source (the `@mg-source` marker / package-relative imports) in dist/client
 *  - no full-package ZIP in dist/client or public/
 *  - the public free ZIP contains only free scenes
 *  - no Polar tokens or the session secret in dist/client
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { unzipSync } from 'fflate';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const client = join(root, 'dist', 'client');
const problems = [];
const ok = (m) => process.stdout.write(`  ✓ ${m}\n`);

if (!existsSync(client)) {
  console.error('dist/client not found. Run `npm run build` first.');
  process.exit(1);
}

const walk = (d) => readdirSync(d).flatMap((n) => (statSync(join(d, n)).isDirectory() ? walk(join(d, n)) : [join(d, n)]));
const files = walk(client);
const textExt = /\.(js|mjs|css|html|json|txt|svg|xml|map)$/;

const { scenes } = await import(pathToFileURL(join(root, 'packages/motivegrids/src/scenes/index.js')).href);
const paid = scenes.filter((s) => s.tier !== 'free');

// Code markers are checked in shipped scripts/styles (docs pages legitimately mention these names).
const codeMarkers = ['@mg-source', "from '../core.js'", "from '../anim.js'", 'polar_oat_', 'POLAR_ACCESS_TOKEN', 'SESSION_SECRET'];
// Real secret values (when present in the environment) are checked in every file.
const secretValues = [process.env.SESSION_SECRET, process.env.POLAR_ACCESS_TOKEN].filter((v) => v && v.length >= 8);

for (const f of files) {
  const rel = relative(root, f);
  if (/motivegrids-full/i.test(f)) problems.push(`full package file is public: ${rel}`);
  if (f.endsWith('.zip') && !/motivegrids-free-/.test(f)) problems.push(`unexpected ZIP in client output: ${rel}`);
  if (/[\\/]scenes[\\/][\w-]+\.js$/.test(f)) problems.push(`scene source file served at a predictable URL: ${rel}`);
  if (!textExt.test(f)) continue;
  const text = readFileSync(f, 'utf8');
  if (/\.(m?js|css)$/.test(f)) for (const m of codeMarkers) if (text.includes(m)) problems.push(`"${m}" found in ${rel}`);
  for (const v of secretValues) if (text.includes(v)) problems.push(`a secret value from the environment appears in ${rel}`);
}
ok(`scanned ${files.length} files in dist/client (${files.filter((f) => /\.(m?js|css)$/.test(f)).length} scripts/styles) for source markers and secrets`);

if (walk(join(root, 'public')).some((f) => /motivegrids-full/.test(f))) problems.push('full package found under public/');
else ok('no full package under public/');

const freeZip = files.find((f) => /motivegrids-free-.*\.zip$/.test(f));
if (!freeZip) problems.push('free ZIP missing from dist/client (run `npm run release`)');
else {
  const names = Object.keys(unzipSync(new Uint8Array(readFileSync(freeZip))));
  const leaked = paid.filter((s) => names.some((n) => n.endsWith(`/${s.id}.js`)));
  if (leaked.length) problems.push(`free ZIP contains paid scenes: ${leaked.map((s) => s.id).join(', ')}`);
  else ok(`free ZIP (${names.length} files) contains no paid scene sources`);
}

const priv = join(root, 'release', 'private');
if (existsSync(priv) && readdirSync(priv).some((n) => n.startsWith('motivegrids-full-'))) ok('full ZIP exists only in release/private (served by the gated route)');
else problems.push('release/private/motivegrids-full-*.zip missing (run `npm run release`)');

if (problems.length) {
  console.error('\nGating check FAILED:');
  for (const p of problems) console.error(`  ✗ ${p}`);
  process.exit(1);
}
console.log('\nGating check passed.');
