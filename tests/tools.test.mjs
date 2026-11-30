import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join, resolve } from 'node:path';
import { icons } from '../packages/morpcons/src/icons/index.js';
import { loaders } from '../packages/morpcons/src/loaders/index.js';
import { effects } from '../packages/morpcons/src/effects/index.js';
import { unique } from '../packages/morpcons/src/unique/index.js';
import { social } from '../packages/morpcons/src/social/index.js';
import { itemMeta, parseName, registryIndex, registryItem, rewriteImports, usage } from '../src/lib/registry-core.js';
import { skillMarkdown } from '../src/lib/skill.js';
import { createClient, parseArgs, registryUrl, safeTarget, search, UsageError } from '../packages/morpcons/bin/cli.js';
import { createMcpHandler } from '../packages/morpcons/bin/mcp.js';

const root = resolve(import.meta.dirname, '..');
const dirs = { icon: 'icons', unique: 'unique', social: 'social', loader: 'loaders', effect: 'effects' };
const all = [
  ...icons.map((d) => ['icon', d]),
  ...unique.map((d) => ['unique', d]),
  ...social.map((d) => ['social', d]),
  ...loaders.map((d) => ['loader', d]),
  ...effects.map((d) => ['effect', d]),
];
const src = (kind, name) => readFileSync(join(root, 'packages/morpcons/src', dirs[kind], `${name}.js`), 'utf8');
const items = all.map(([k, d]) => registryItem(k, d, src(k, d.name)));
const metas = all.map(([k, d]) => itemMeta(k, d, src(k, d.name)));

/* ---------- registry ---------- */
test('registry: every item builds, names are unique and round-trip', () => {
  const total = icons.length + unique.length + social.length + loaders.length + effects.length;
  assert.equal(items.length, total);
  assert.equal(new Set(items.map((i) => i.name)).size, total);
  for (const [i, it] of items.entries()) {
    const [kind, def] = all[i];
    // Unique icons share the unprefixed namespace with icons; the server checks both packs.
    assert.deepEqual(parseName(it.name), { kind: kind === 'unique' ? 'icon' : kind, name: def.name }, `${it.name} parses back`);
    assert.equal(it.files.length, 1);
    assert.deepEqual(it.dependencies, ['morpcons']);
    assert.match(it.files[0].path, /^lib\/morpcons\/(icons|unique|social|loaders|effects)\/[a-z0-9-]+\.js$/);
    assert.equal(it.meta.tier, def.tier === 'free' ? 'free' : 'pro');
    assert.ok(it.description, `${it.name} description`);
  }
  // No icon name may look like a loader or effect.
  assert.ok(icons.every((d) => !/^(loader|effect)-/.test(d.name)));
});

test('registry: sources import only from published morpcons entry points', () => {
  for (const it of items) {
    const specs = [...it.files[0].content.matchAll(/from\s+['"]([^'"]+)['"]/g)].map((m) => m[1]);
    assert.ok(specs.length, `${it.name} imports`);
    for (const s of specs) assert.match(s, /^morpcons\/(core|shapes|loader|text)$/, `${it.name} imports ${s}`);
  }
  const pkg = JSON.parse(readFileSync(join(root, 'packages/morpcons/package.json'), 'utf8'));
  for (const e of ['./core', './shapes', './loader', './text']) assert.ok(pkg.exports[e], `package exports ${e}`);
  assert.throws(() => rewriteImports("import x from '../secret.js';"), /Unknown import/);
  assert.throws(() => rewriteImports("import x from './local.js';"), /relative import/);
});

test('registry: rewritten files run against the package and register their item', () => {
  const dir = join(root, 'tmp', 'registry-run');
  rmSync(dir, { recursive: true, force: true });
  const pick = ['copy', 'loader-ring', 'effect-roll', 'ai-chat', 'egg-chick'].map((n) => items.find((i) => i.name === n));
  for (const it of pick) {
    const out = join(dir, it.files[0].path);
    mkdirSync(resolve(out, '..'), { recursive: true });
    writeFileSync(out, it.files[0].content);
  }
  const script = `
    const base = ${JSON.stringify('file:///' + dir.replace(/\\/g, '/') + '/lib/morpcons/')};
    await import(base + 'icons/copy.js'); await import(base + 'icons/ai-chat.js');
    await import(base + 'loaders/ring.js'); await import(base + 'effects/roll.js'); await import(base + 'unique/egg-chick.js');
    const m = await import('morpcons');
    console.log(JSON.stringify([!!m.getMorpCon('copy'), !!m.getMorpCon('ai-chat'), !!m.getLoader('ring'), !!m.getTextEffect('roll'), !!m.getMorpCon('egg-chick')]));`;
  const r = spawnSync(process.execPath, ['--input-type=module', '-e', script], { cwd: root, encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
  assert.equal(r.stdout.trim(), '[true,true,true,true,true]');
  rmSync(dir, { recursive: true, force: true });
});

test('registry: index has metadata only, never source', () => {
  const idx = registryIndex(metas, 'https://example.com');
  assert.equal(idx.items.length, items.length);
  assert.ok(!JSON.stringify(idx).includes('defineMorpCon'));
  const copy = idx.items.find((i) => i.name === 'copy');
  assert.deepEqual(copy.meta.states, ['idle', 'done']);
  assert.equal(copy.meta.tier, 'free');
  assert.match(usage(metas.find((m) => m.name === 'effect-count')), /value=\{/);
});

test('parseName rejects anything that is not a plain slug', () => {
  for (const bad of ['', '../x', 'a/b', 'A', 'x.json', '-x', 'x-', 'a--b']) assert.equal(parseName(bad), null, bad);
});

/* ---------- skill ---------- */
test('skill: frontmatter, every item and its states, Pro marked', () => {
  const md = skillMarkdown(metas, { site: 'https://example.com', version: '0.3.0' });
  assert.match(md, /^---\nname: morpcons\ndescription: .+\n---\n/);
  for (const m of metas) assert.ok(md.includes(`\`${m.id}\``), `${m.name} listed`);
  assert.ok(md.includes('- `copy`: idle, done\n'));
  assert.ok(md.includes('- `ai-chat`: idle, thinking, done (Pro)'));
});

/* ---------- CLI ---------- */
test('cli: argument parsing and registry URL rules', () => {
  assert.deepEqual(parseArgs(['add', 'copy', '--dir', 'x', '--overwrite']), { cmd: 'add', args: ['copy'], flags: { dir: 'x', overwrite: true } });
  assert.deepEqual(parseArgs(['list', '--registry=https://a.b']).flags, { registry: 'https://a.b' });
  assert.throws(() => parseArgs(['add', '--nope']), UsageError);
  assert.equal(registryUrl({ registry: 'https://a.b/' }, {}), 'https://a.b');
  assert.equal(registryUrl({}, { MORPCONS_REGISTRY: 'http://localhost:4321' }), 'http://localhost:4321');
  assert.throws(() => registryUrl({ registry: 'http://evil.com' }, {}), /https/);
  assert.throws(() => registryUrl({}, {}), /No registry/);
});

test('cli: files from the registry cannot escape the target folder', () => {
  const dir = resolve('proj', 'lib');
  assert.equal(safeTarget(dir, 'lib/morpcons/icons/copy.js'), join(dir, 'icons', 'copy.js'));
  assert.equal(safeTarget(dir, 'lib/morpcons/unique/egg-chick.js'), join(dir, 'unique', 'egg-chick.js'));
  for (const bad of ['lib/morpcons/../../etc/x.js', '../x.js', 'lib/morpcons/icons/x.sh', '/abs/icons/x.js', 'lib/morpcons/other/x.js']) {
    assert.throws(() => safeTarget(dir, bad), /Refusing/, bad);
  }
});

test('cli: search matches every word across name, title and tags', () => {
  const idx = registryIndex(metas, '').items.map((i) => ({ ...i.meta, name: i.name, title: i.title }));
  assert.ok(search(idx, 'copy').some((i) => i.name === 'copy'));
  assert.ok(search(idx, 'menu close').every((i) => i.kind === 'icon'));
  assert.ok(search(idx, '', { kind: 'effect', tier: 'free' }).length === 3);
});

/* ---------- registry client + MCP ---------- */
function fakeRegistry({ keys = ['GOOD'] } = {}) {
  const sent = [];
  const index = registryIndex(metas, 'https://r.test');
  const f = async (url, { headers }) => {
    sent.push({ url, headers });
    const name = /\/r\/([^/]+)\.json$/.exec(url)[1];
    if (name === 'index') return Response.json(index);
    const it = items.find((i) => i.name === name);
    if (!it) return Response.json({ error: 'not_found', message: 'nope' }, { status: 404 });
    if (it.meta.tier === 'pro') {
      const key = /^Bearer (.+)$/.exec(headers.Authorization || '')?.[1];
      if (!key) return Response.json({ error: 'key_required', message: 'Pro item' }, { status: 401 });
      if (!keys.includes(key)) return Response.json({ error: 'not_found', message: 'bad key' }, { status: 403 });
    }
    return Response.json(it);
  };
  return { f, sent };
}

test('client: Pro items need a key; free items never send one', async () => {
  const { f, sent } = fakeRegistry();
  const anon = createClient({ registry: 'https://r.test', fetch: f });
  assert.ok((await anon.item('copy')).item);
  assert.equal((await anon.item('ai-chat')).status, 401);
  assert.equal((await anon.item('../x')).status, 400);
  const keyed = createClient({ registry: 'https://r.test', key: 'GOOD', fetch: f });
  assert.ok((await keyed.item('ai-chat')).item);
  assert.equal((await createClient({ registry: 'https://r.test', key: 'BAD', fetch: f }).item('ai-chat')).status, 403);
  assert.ok(sent.every((s) => !s.url.includes('GOOD')), 'key never in a URL');
});

test('mcp: initialize, list tools, search, get with and without source', async () => {
  const { f } = fakeRegistry();
  const h = createMcpHandler({ registry: 'https://r.test', fetch: f });
  const init = await h({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-06-18', capabilities: {} } });
  assert.equal(init.result.protocolVersion, '2025-06-18');
  assert.ok(init.result.capabilities.tools);
  assert.equal(await h({ jsonrpc: '2.0', method: 'notifications/initialized' }), null);
  const list = await h({ jsonrpc: '2.0', id: 2, method: 'tools/list' });
  assert.deepEqual(list.result.tools.map((t) => t.name), ['search_morpcons', 'get_morpcon']);

  const call = async (name, args) => (await h({ jsonrpc: '2.0', id: 3, method: 'tools/call', params: { name, arguments: args } })).result;
  const s = await call('search_morpcons', { query: 'copy', kind: 'icon' });
  assert.match(s.content[0].text, /- copy \(icon, free\): Copy — states: idle, done/);
  const g = await call('get_morpcon', { name: 'copy', includeSource: true });
  assert.match(g.content[0].text, /States: idle, done/);
  assert.match(g.content[0].text, /<MorpCon name="copy"/);
  assert.match(g.content[0].text, /from 'morpcons\/core'/);
  const pro = await call('get_morpcon', { name: 'ai-chat', includeSource: true });
  assert.match(pro.content[0].text, /Source not available: Pro item/);
  assert.ok(!pro.content[0].text.includes('defineMorpCon'));
  const missing = await call('get_morpcon', { name: 'nope' });
  assert.equal(missing.isError, true);

  const keyed = createMcpHandler({ registry: 'https://r.test', key: 'GOOD', fetch: f });
  const ok = await keyed({ jsonrpc: '2.0', id: 4, method: 'tools/call', params: { name: 'get_morpcon', arguments: { name: 'ai-chat', includeSource: true } } });
  assert.match(ok.result.content[0].text, /defineMorpCon/);
  assert.ok(!ok.result.content[0].text.includes('GOOD'), 'key never in output');

  assert.equal((await h({ jsonrpc: '2.0', id: 5, method: 'nope' })).error.code, -32601);
  assert.equal((await h({ jsonrpc: '2.0', id: 6, method: 'tools/call', params: { name: 'nope' } })).error.code, -32602);
  assert.equal((await h({ id: 7 })).error.code, -32600);
});
