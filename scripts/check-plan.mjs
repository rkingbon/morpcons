#!/usr/bin/env node
/**
 * Validates the icon master plan in plan/icons/<category>.json.
 *
 *   node scripts/check-plan.mjs            # errors exit 1; warnings are printed
 *   node scripts/check-plan.mjs --summary  # also print counts per category
 *
 * Each file: { "category": "<id>", "icons": [{ name, title, states, motion, tags, tier }] }
 * Errors: bad shape, unknown category, a name used twice (in the plan or by an existing icon),
 * duplicate concepts (same words after normalising plurals/order), wrong counts or free share.
 * Warnings: names that are very close to another (one extra word), for a human to judge.
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const { categories, categoryIds } = await import(pathToFileURL(join(root, 'src/lib/categories.js')).href);
const { icons } = await import(pathToFileURL(join(root, 'packages/morpcons/src/icons/index.js')).href);
const { unique } = await import(pathToFileURL(join(root, 'packages/morpcons/src/unique/index.js')).href);

const MIN = 40, MAX = 60, TOTAL = 2000;
const errors = [];
const warnings = [];
const err = (m) => errors.push(m);

const singular = (w) => (w.length > 3 && w.endsWith('ies') ? w.slice(0, -3) + 'y' : w.length > 3 && /(ss|us)$/.test(w) ? w : w.length > 3 && w.endsWith('es') && /(ch|sh|x|s)es$/.test(w) ? w.slice(0, -2) : w.length > 3 && w.endsWith('s') ? w.slice(0, -1) : w);
const concept = (name) => name.split('-').map(singular).sort().join('-');

const owner = new Map(); // name -> where
const concepts = new Map(); // normalised -> name
// Planned entries whose icon now exists in the same category count as drawn (progress), not duplicates.
const drawn = new Map(icons.map((i) => [i.name, i.category]));
for (const i of icons) { owner.set(i.name, `existing icon (${i.category})`); concepts.set(concept(i.name), i.name); }
for (const u of unique) { owner.set(u.name, 'unique pack'); concepts.set(concept(u.name), u.name); }

const dir = join(root, 'plan/icons');
const files = existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.json')).sort() : [];
const counts = {};
let total = 0;
let free = 0;
let done = 0;

for (const f of files) {
  const id = f.replace(/\.json$/, '');
  let data;
  try {
    data = JSON.parse(readFileSync(join(dir, f), 'utf8'));
  } catch (e) {
    err(`${f}: invalid JSON (${e.message})`);
    continue;
  }
  if (!categoryIds.includes(id)) err(`${f}: "${id}" is not a category in src/lib/categories.js`);
  if (data.category !== id) err(`${f}: "category" must be "${id}"`);
  const list = Array.isArray(data.icons) ? data.icons : (err(`${f}: missing "icons" array`), []);
  counts[id] = { n: list.length, free: 0 };
  for (const [k, it] of list.entries()) {
    const at = `${id}[${k}] ${it?.name ?? '?'}`;
    if (!it || typeof it !== 'object') { err(`${at}: not an object`); continue; }
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(it.name ?? '')) err(`${at}: name must be kebab-case`);
    if (!it.title || typeof it.title !== 'string') err(`${at}: missing title`);
    if (!Array.isArray(it.states) || it.states.length < 2 || it.states.length > 4) err(`${at}: needs 2–4 states`);
    else {
      if (new Set(it.states).size !== it.states.length) err(`${at}: repeated state`);
      if (it.states.some((s) => !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(s))) err(`${at}: states must be kebab-case`);
    }
    if (!it.motion || typeof it.motion !== 'string' || it.motion.length < 12) err(`${at}: describe the motion`);
    if (!Array.isArray(it.tags) || it.tags.length < 4) err(`${at}: needs at least 4 tags`);
    if (!['free', 'paid'].includes(it.tier)) err(`${at}: tier must be "free" or "paid"`);
    if (it.tier === 'free') { counts[id].free++; free++; }
    if (drawn.get(it.name) === id) { done++; counts[id].done = (counts[id].done ?? 0) + 1; continue; }
    if (owner.has(it.name)) err(`${at}: name already used by ${owner.get(it.name)}`);
    else owner.set(it.name, id);
    const c = concept(it.name ?? '');
    if (concepts.has(c) && concepts.get(c) !== it.name) err(`${at}: same concept as "${concepts.get(c)}"`);
    else concepts.set(c, it.name);
  }
  total += list.length;
  const { n, free: fr } = counts[id];
  if (n < MIN || n > MAX) err(`${f}: ${n} icons (expected ${MIN}–${MAX})`);
  const share = n ? fr / n : 0;
  if (n && (share < 0.15 || share > 0.25)) err(`${f}: ${fr}/${n} free (${Math.round(share * 100)}%, expected about 20%)`);
}

// Near-duplicates: a name equal to another plus one extra word (e.g. "cloud" vs "cloud-sync").
const all = [...owner.keys()];
const byConcept = new Map(all.map((n) => [concept(n), n]));
for (const n of all) {
  const parts = concept(n).split('-');
  if (parts.length < 2) continue;
  for (let i = 0; i < parts.length; i++) {
    const shorter = parts.filter((_, j) => j !== i).join('-');
    const other = byConcept.get(shorter);
    const planned = (x) => categoryIds.includes(owner.get(x));
    if (other && other !== n && (planned(n) || planned(other))) warnings.push(`${n} (${owner.get(n)}) vs ${other} (${owner.get(other)})`);
  }
}

const missing = categoryIds.filter((id) => !counts[id]);
if (files.length && missing.length) err(`No plan file for: ${missing.join(', ')}`);
if (files.length && total < TOTAL) err(`Total ${total} new icons (need ${TOTAL}+)`);

if (process.argv.includes('--summary') || !errors.length) {
  for (const c of categories) if (counts[c.id]) console.log(`${c.label.padEnd(24)} ${String(counts[c.id].n).padStart(3)}  (${counts[c.id].free} free)${counts[c.id].done ? `  ${counts[c.id].done} drawn` : ''}`);
  console.log(`\n${total} new icons in ${files.length} categories, ${free} free (${total ? Math.round((free / total) * 100) : 0}%). Drawn so far: ${done} of ${total}.`);
}
if (warnings.length) console.log(`\n${warnings.length} near-duplicate name${warnings.length === 1 ? '' : 's'} to check by eye:\n  ${warnings.join('\n  ')}`);
if (errors.length) {
  console.log(`\n✗ ${errors.length} error${errors.length === 1 ? '' : 's'}:\n  ${errors.slice(0, 200).join('\n  ')}${errors.length > 200 ? `\n  … and ${errors.length - 200} more` : ''}`);
  process.exit(1);
}
console.log('\n✓ Plan is valid.');
