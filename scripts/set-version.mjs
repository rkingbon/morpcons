#!/usr/bin/env node
/**
 * Set the MorpCons version everywhere it lives, in one step:
 *   packages/morpcons/package.json   "version"
 *   packages/morpcons/src/core.js    export const VERSION  (the site and MCP server read this)
 *   package.json                     the site's "morpcons" dependency
 *
 *   npm run version:set 0.4.0
 *   npm run version:set minor        (or patch / major)
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pkgPath = join(root, 'packages/morpcons/package.json');
const corePath = join(root, 'packages/morpcons/src/core.js');
const rootPkgPath = join(root, 'package.json');

const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
const current = pkg.version;
const arg = process.argv[2];
if (!arg) {
  console.error(`Usage: npm run version:set <x.y.z | patch | minor | major>   (current: ${current})`);
  process.exit(2);
}

let next = arg;
const [ma, mi, pa] = current.split('-')[0].split('.').map(Number);
if (arg === 'patch') next = `${ma}.${mi}.${pa + 1}`;
else if (arg === 'minor') next = `${ma}.${mi + 1}.0`;
else if (arg === 'major') next = `${ma + 1}.0.0`;
if (!/^\d+\.\d+\.\d+(-[0-9A-Za-z.-]+)?$/.test(next)) {
  console.error(`"${arg}" is not a version. Use x.y.z, patch, minor or major.`);
  process.exit(2);
}

pkg.version = next;
writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n');

const core = readFileSync(corePath, 'utf8');
const updated = core.replace(/export const VERSION = '[^']*';/, `export const VERSION = '${next}';`);
if (updated === core && !core.includes(`VERSION = '${next}'`)) throw new Error('VERSION not found in core.js');
writeFileSync(corePath, updated);

const rootPkg = JSON.parse(readFileSync(rootPkgPath, 'utf8'));
rootPkg.dependencies.morpcons = next;
writeFileSync(rootPkgPath, JSON.stringify(rootPkg, null, 2) + '\n');

console.log(`MorpCons ${current} → ${next}`);
console.log('Updated packages/morpcons/package.json, src/core.js and package.json.');
console.log('Next: npm install (refreshes the lockfile), then npm run release:check.');
