#!/usr/bin/env node
/**
 * Pre-publish checklist for the `morpcons` npm package. `npm run release:npm` runs it, then
 * builds the free-only package (scripts/build-npm.mjs) and publishes dist-npm/.
 * Also runs on demand with `npm run release:check`.
 * Any failed check stops the publish.
 *
 *   1. Versions agree: package.json, core.js VERSION and the site's dependency.
 *   2. The version isn't already on npm.
 *   3. Generated indexes list exactly the files on disk.
 *   4. The CLI has a production registry URL (DEFAULT_REGISTRY).
 *   5. The test suite passes.
 *   6. Summary of what will ship (free vs Pro items included).
 *
 * MORPCONS_SKIP_REGISTRY_CHECK=1 skips check 4 for a release without the CLI registry.
 */
import { readFileSync, readdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pkgDir = join(root, 'packages/morpcons');
const read = (p) => readFileSync(join(root, p), 'utf8');
const problems = [];
const ok = (msg) => console.log(`  ✓ ${msg}`);
const fail = (msg) => { problems.push(msg); console.log(`  ✗ ${msg}`); };

console.log('\nMorpCons release check\n');

/* 1. versions */
const pkg = JSON.parse(read('packages/morpcons/package.json'));
const coreVersion = /export const VERSION = '([^']*)'/.exec(read('packages/morpcons/src/core.js'))?.[1];
const siteDep = JSON.parse(read('package.json')).dependencies?.morpcons;
if (pkg.version === coreVersion && pkg.version === siteDep) ok(`Version ${pkg.version} everywhere`);
else fail(`Versions differ: package.json ${pkg.version}, core.js ${coreVersion}, site dependency ${siteDep}. Run: npm run version:set ${pkg.version}`);

/* 2. not already published */
const npmCmd = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const view = spawnSync(npmCmd, ['view', `morpcons@${pkg.version}`, 'version'], { encoding: 'utf8', shell: process.platform === 'win32' });
if (view.status !== 0 && !/E404|404/.test(view.stderr)) console.log(`  • Couldn't reach npm to check ${pkg.version} (offline?)`);
else if (view.stdout.trim() === pkg.version) fail(`morpcons@${pkg.version} is already on npm. Bump it: npm run version:set patch (or minor)`);
else ok(`${pkg.version} is not on npm yet`);

/* 3. indexes */
for (const dir of ['icons', 'unique', 'social', 'loaders', 'effects']) {
  const files = readdirSync(join(pkgDir, 'src', dir)).filter((f) => f.endsWith('.js') && f !== 'index.js').sort();
  const index = read(`packages/morpcons/src/${dir}/index.js`);
  const listed = [...index.matchAll(/from '\.\/([^']+)'/g)].map((m) => m[1]).sort();
  if (JSON.stringify(files) === JSON.stringify(listed)) ok(`${dir}/index.js lists all ${files.length} files`);
  else fail(`${dir}/index.js is out of date. Run: node scripts/gen-icon-index.mjs`);
}

/* 4. CLI registry */
const registry = /export const DEFAULT_REGISTRY = '([^']*)'/.exec(read('packages/morpcons/bin/cli.js'))?.[1] ?? '';
if (process.env.MORPCONS_SKIP_REGISTRY_CHECK === '1') console.log('  • Skipped the CLI registry check (MORPCONS_SKIP_REGISTRY_CHECK=1)');
else if (/^https:\/\/[^\s/]+/.test(registry)) ok(`CLI registry: ${registry}`);
else fail('DEFAULT_REGISTRY in packages/morpcons/bin/cli.js is empty. Set it to your production site (https://…) so `npx morpcons` works out of the box.');

/* 5. tests */
console.log('  … running tests');
const t = spawnSync(process.execPath, ['--test', 'tests/*.test.mjs'], { cwd: root, encoding: 'utf8' });
const summary = (t.stdout.match(/ℹ (pass|fail) \d+/g) || []).join(', ');
if (t.status === 0) ok(`Tests pass (${summary})`);
else fail(`Tests fail (${summary}). Run: npm test`);

/* 6. what ships */
const load = async (dir) => (await import(pathToFileURL(join(pkgDir, 'src', dir, 'index.js')).href)).default;
const packs = { icons: await load('icons'), unique: await load('unique'), social: await load('social'), loaders: await load('loaders'), effects: await load('effects') };
const counts = Object.entries(packs).map(([k, list]) => `${k} ${list.length} (${list.filter((i) => i.tier === 'free').length} free)`);
console.log(`\n  Ships: ${counts.join(', ')}`);
const pro = Object.values(packs).flat().filter((i) => i.tier !== 'free').length;
console.log(`  The npm package gets only the free items; ${pro} Pro items ship as stubs (no source) and install with a license key.`);

if (problems.length) {
  console.log(`\n✗ ${problems.length} problem${problems.length === 1 ? '' : 's'}. Fix ${problems.length === 1 ? 'it' : 'them'} before publishing.\n`);
  process.exit(1);
}
console.log(`\n✓ Ready to publish morpcons@${pkg.version}: npm run release:npm\n`);
