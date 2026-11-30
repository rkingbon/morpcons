#!/usr/bin/env node
/**
 * End-to-end test of license unlock and gated downloads against the BUILT server
 * (`npm run build` first), using a local mock of Polar's license-key API.
 *
 *   node scripts/e2e-license.mjs
 *
 * This proves the flow and the gating logic. It does not replace a real Polar
 * sandbox test (see /docs/polar-setup#6-test-in-the-sandbox).
 */
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { readdir, readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const ORG = '11111111-1111-4111-8111-111111111111';
const BENEFIT = '22222222-2222-4222-8222-222222222222';
const OTHER = '33333333-3333-4333-8333-333333333333';
const MOCK_PORT = 4801;
const APP_PORT = 4802;
const BASE = `http://127.0.0.1:${APP_PORT}`;
const libraryPacks = [
  { pack: 'icons', path: '/library', free: 40, paid: 160, example: 'refresh' },
  { pack: 'unique', path: '/library/unique', free: 10, paid: 78, example: 'apple-core' },
  { pack: 'loaders', path: '/library/loaders', free: 10, paid: 50, example: 'bars-pulse' },
  { pack: 'effects', path: '/library/effects', free: 3, paid: 12, example: 'typewriter' },
];

const keys = {
  'MG-VALID-KEY-0001': { id: '44444444-4444-4444-8444-444444444444', benefit: BENEFIT, status: 'granted' },
  'MG-OTHER-PRODUCT-1': { id: '55555555-5555-4555-8555-555555555555', benefit: OTHER, status: 'granted' },
  'MG-REVOKED-KEY-01': { id: '66666666-6666-4666-8666-666666666666', benefit: BENEFIT, status: 'revoked' },
  'MG-DISABLED-KEY-1': { id: '77777777-7777-4777-8777-777777777777', benefit: BENEFIT, status: 'disabled' },
  'MG-EXPIRED-KEY-01': { id: '88888888-8888-4888-8888-888888888888', benefit: BENEFIT, status: 'granted', expires: '2020-01-01T00:00:00Z' },
};
const byId = Object.fromEntries(Object.entries(keys).map(([k, v]) => [v.id, { key: k, ...v }]));
let polarCalls = 0;

const asLicense = (k) => ({
  id: k.id, organization_id: ORG, benefit_id: k.benefit, status: k.status, key: k.key,
  display_key: `****-${k.key.slice(-4)}`, expires_at: k.expires ?? null, customer: { email: 'buyer@example.com' },
});

// ---- Mock Polar
const mock = createServer((req, res) => {
  let body = '';
  req.on('data', (c) => (body += c));
  req.on('end', () => {
    polarCalls++;
    const send = (status, json) => { res.writeHead(status, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(json)); };
    if (req.headers.authorization !== 'Bearer polar_oat_e2e') return send(401, { error: 'Unauthorized' });
    if (req.method === 'POST' && req.url === '/v1/license-keys/validate') {
      const { key, organization_id, benefit_id } = JSON.parse(body);
      const k = keys[key] && { key, ...keys[key] };
      if (!k || organization_id !== ORG) return send(404, { error: 'ResourceNotFound', detail: 'License key not found' });
      if (k.status === 'revoked') return send(404, { error: 'ResourceNotFound', detail: 'License key is revoked' });
      if (k.status === 'disabled') return send(404, { error: 'ResourceNotFound', detail: 'License key is disabled' });
      if (k.expires && Date.parse(k.expires) < Date.now()) return send(404, { error: 'ResourceNotFound', detail: 'License key has expired' });
      if (benefit_id && benefit_id !== k.benefit) return send(404, { error: 'ResourceNotFound', detail: 'License key not found' });
      return send(200, asLicense(k));
    }
    const m = req.url.match(/^\/v1\/license-keys\/([\w-]+)$/);
    if (req.method === 'GET' && m) return byId[m[1]] ? send(200, asLicense(byId[m[1]])) : send(404, { error: 'ResourceNotFound' });
    send(404, { error: 'NotFound' });
  });
});
await new Promise((r) => mock.listen(MOCK_PORT, '127.0.0.1', r));

// ---- Built app server
let serverLog = '';
const app = spawn(process.execPath, ['dist/server/entry.mjs'], {
  cwd: root,
  env: {
    ...process.env,
    HOST: '127.0.0.1', PORT: String(APP_PORT),
    POLAR_SERVER: 'sandbox', POLAR_API_BASE: `http://127.0.0.1:${MOCK_PORT}`,
    POLAR_ACCESS_TOKEN: 'polar_oat_e2e', POLAR_ORGANIZATION_ID: ORG, POLAR_BENEFIT_ID: BENEFIT,
    SESSION_SECRET: 'e2e-session-secret-0123456789abcdef0123456789', TRUST_PROXY: 'true',
  },
});
app.stdout.on('data', (d) => (serverLog += d));
app.stderr.on('data', (d) => (serverLog += d));

async function waitUp() {
  for (let i = 0; i < 60; i++) {
    try { if ((await fetch(`${BASE}/api/license/status`)).ok) return; } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error('server did not start:\n' + serverLog);
}

let ipCounter = 1;
const freshIp = () => `10.0.0.${ipCounter++}`;
const unlock = (key, ip = freshIp(), headers = {}) =>
  fetch(`${BASE}/api/license/unlock`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Forwarded-For': ip, ...headers }, body: JSON.stringify({ key }) });
const cookieFrom = (res) => (res.headers.get('set-cookie') || '').split(';')[0];

const results = [];
async function step(name, fn) {
  try { await fn(); results.push(['✓', name]); } catch (e) { results.push(['✗', name, e.message]); }
}

if (process.argv.includes('--serve')) {
  // Manual UI testing: keep the mock + app running. Test keys: see `keys` above.
  await waitUp();
  console.log(`Mock Polar on :${MOCK_PORT}, app on ${BASE}. Valid test key: MG-VALID-KEY-0001. Ctrl+C to stop.`);
  const stop = () => { app.kill(); mock.close(); process.exit(0); };
  process.on('SIGINT', stop);
  process.on('SIGTERM', stop);
  await new Promise(() => {});
}

try {
  await waitUp();

  await step('status: configured and locked without a session', async () => {
    const s = await (await fetch(`${BASE}/api/license/status`)).json();
    assert.equal(s.configured, true);
    assert.equal(s.unlocked, false);
  });

  await step('full ZIP is refused without a session', async () => {
    assert.equal((await fetch(`${BASE}/api/download/full`)).status, 403);
  });

  await step('anonymous Library pages render only free tiles and their purchase card', async () => {
    for (const { pack, path, free, example } of libraryPacks) {
      const response = await fetch(BASE + path);
      assert.equal(response.status, 200);
      assert.equal(response.headers.get('cache-control'), 'private, no-store');
      const html = await response.text();
      assert.match(html, /data-license-catalog="locked"/);
      assert.match(html, /class="fullset"/);
      assert.equal([...html.matchAll(/<li\b[^>]*data-tier="free"/g)].length, free, pack);
      assert.doesNotMatch(html, /<li\b[^>]*data-tier="paid"/);
      assert.ok(!html.includes(`data-name="${example}"`));
      assert.equal((await fetch(`${BASE}/api/library/${pack}.js`)).status, 403);
    }
  });

  await step('public browser assets contain no Pro Sync transition code', async () => {
    const assets = join(root, 'dist/client/_astro');
    for (const file of await readdir(assets)) {
      if (file.endsWith('.js')) assert.doesNotMatch(await readFile(join(assets, file), 'utf8'), /syncing>synced/, file);
    }
  });

  await step('the public Full set backgrounds use PNGs without inline SVG artwork', async () => {
    for (const { pack, path } of libraryPacks) {
      const html = await (await fetch(BASE + path)).text();
      const background = html.match(/<div class="ghosts"[\s\S]*?<\/div>/)?.[0] ?? '';
      const assetPath = `/library-art/${pack}.png`;
      assert.ok(background.includes(assetPath));
      assert.doesNotMatch(background, /<svg\b/);
      const png = await fetch(BASE + assetPath);
      assert.equal(png.status, 200);
      assert.equal(png.headers.get('content-type'), 'image/png');
      assert.equal(Buffer.from(await png.arrayBuffer()).subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
    }
  });

  await step('the Icons catalog lists text-only badges and serves raster modal previews', async () => {
    const response = await fetch(BASE + '/icons?icon=refresh');
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('cache-control'), 'private, no-store');
    const html = await response.text();
    assert.match(html, /See All 200 Icons/);
    assert.match(html, /data-license-catalog="locked"/);
    assert.equal([...html.matchAll(/data-icon-name="/g)].length, 200);
    const proBadge = html.match(/<button\b[^>]*data-icon-name="refresh"[\s\S]*?<\/button>/)?.[0] ?? '';
    assert.match(proBadge, />\s*Sync\s*<\/button>$/);
    const asset = await fetch(BASE + '/icon-art/states/refresh.png');
    assert.equal(asset.headers.get('content-type'), 'image/png');
    assert.equal(Buffer.from(await asset.arrayBuffer()).subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  });

  for (const [key, code] of [['nope', 'invalid_format'], ['MG-UNKNOWN-KEY-9', 'not_found'], ['MG-OTHER-PRODUCT-1', 'wrong_product'],
    ['MG-REVOKED-KEY-01', 'revoked'], ['MG-DISABLED-KEY-1', 'disabled'], ['MG-EXPIRED-KEY-01', 'expired']]) {
    await step(`unlock rejects ${code}`, async () => {
      const r = await unlock(key);
      const b = await r.json();
      assert.equal(b.ok, false);
      assert.equal(b.code, code);
      assert.equal(r.headers.get('set-cookie'), null);
    });
  }

  await step('cross-site unlock POST is blocked', async () => {
    const r = await unlock('MG-VALID-KEY-0001', freshIp(), { Origin: 'https://evil.example' });
    assert.equal(r.status, 403);
  });

  let cookie = '';
  await step('valid key unlocks; HttpOnly cookie holds no raw key; response has no key', async () => {
    const r = await unlock('MG-VALID-KEY-0001', freshIp(), { Origin: BASE, 'Sec-Fetch-Site': 'same-origin' });
    const text = await r.text();
    assert.equal(r.status, 200, text);
    assert.equal(text.includes('MG-VALID-KEY-0001'), false);
    const setCookie = r.headers.get('set-cookie') || '';
    assert.match(setCookie, /HttpOnly/i);
    assert.match(setCookie, /SameSite=Lax/i);
    cookie = cookieFrom(r);
    const decoded = Buffer.from(cookie.split('=')[1].split('.')[0], 'base64url').toString();
    assert.equal(decoded.includes('MG-VALID-KEY-0001'), false);
  });

  await step('status reports unlocked with a masked key', async () => {
    const s = await (await fetch(`${BASE}/api/license/status`, { headers: { Cookie: cookie } })).json();
    assert.equal(s.unlocked, true);
    assert.equal(s.license.displayKey, '****-0001');
    assert.equal(s.license.customerEmail, 'bu•••@example.com');
  });

  await step('an active license reveals Pro tiles and serves their original definitions privately', async () => {
    const headers = { Cookie: cookie };
    for (const { pack, path, paid, example } of libraryPacks) {
      const page = await fetch(BASE + path, { headers });
      assert.equal(page.headers.get('cache-control'), 'private, no-store');
      const html = await page.text();
      assert.match(html, /data-license-catalog="unlocked"/);
      assert.equal([...html.matchAll(/<li\b[^>]*data-tier="paid"/g)].length, paid, pack);
      assert.ok(html.includes(`data-name="${example}"`));
      const before = polarCalls;
      const response = await fetch(`${BASE}/api/library/${pack}.js`, { headers });
      assert.equal(response.status, 200);
      assert.equal(response.headers.get('cache-control'), 'private, no-store');
      assert.ok(polarCalls > before);
      const source = Buffer.from(await response.text()).toString('base64');
      const { default: definitions } = await import(`data:text/javascript;base64,${source}`);
      assert.equal(definitions.length, paid);
      assert.ok(definitions.every(({ tier }) => tier === 'paid'));
      assert.ok(definitions.some(({ name }) => name === example));
    }
  });

  await step('full ZIP: entitlement passes with the session (fresh Polar check each time)', async () => {
    const before = polarCalls;
    const r = await fetch(`${BASE}/api/download/full`, { headers: { Cookie: cookie } });
    // The MorpCons release ZIP is built in phase 6; until then the gate passes and reports the missing file.
    if (r.status === 503) assert.equal((await r.json()).code, 'missing_release');
    else {
      assert.equal(r.status, 200);
      assert.equal(r.headers.get('content-type'), 'application/zip');
    }
    assert.ok(polarCalls > before, 'download re-checked entitlement with Polar');
  });

  await step('a tampered cookie is rejected', async () => {
    const bad = cookie.slice(0, -2) + (cookie.endsWith('A') ? 'BB' : 'AA');
    assert.equal((await fetch(`${BASE}/api/download/full`, { headers: { Cookie: bad } })).status, 403);
  });

  await step('revoking the key in Polar blocks the next paid download', async () => {
    byId['44444444-4444-4444-8444-444444444444'].status = 'revoked';
    const r = await fetch(`${BASE}/api/download/full`, { headers: { Cookie: cookie } });
    assert.equal(r.status, 403);
    assert.equal((await r.json()).code, 'revoked');
    assert.equal((await fetch(`${BASE}/api/library/icons.js`, { headers: { Cookie: cookie } })).status, 403);
    assert.match(r.headers.get('set-cookie') || '', /mg_license=;|Max-Age=0|Expires=Thu, 01 Jan 1970/i);
    byId['44444444-4444-4444-8444-444444444444'].status = 'granted';
  });

  await step('lock clears the session cookie', async () => {
    const r = await fetch(`${BASE}/api/license/lock`, {
      method: 'POST', headers: { Cookie: cookie, Origin: BASE, 'Sec-Fetch-Site': 'same-origin' },
    });
    assert.equal(r.status, 200);
    assert.match(r.headers.get('set-cookie') || '', /mg_license=;|Max-Age=0|Expires=Thu, 01 Jan 1970/i);
  });

  await step('rate limit: 7th attempt from one IP within 15 minutes gets 429 with Retry-After', async () => {
    const ip = freshIp();
    for (let i = 0; i < 6; i++) await unlock('MG-UNKNOWN-KEY-9', ip);
    const r = await unlock('MG-VALID-KEY-0001', ip);
    assert.equal(r.status, 429);
    assert.ok(Number(r.headers.get('retry-after')) > 0);
  });

  await step('raw keys never appear in server logs', async () => {
    for (const k of Object.keys(keys)) assert.equal(serverLog.includes(k), false, `${k} logged`);
  });
} finally {
  app.kill();
  mock.close();
}

for (const [mark, name, err] of results) console.log(`${mark} ${name}${err ? `\n    ${err}` : ''}`);
const failed = results.filter((r) => r[0] === '✗').length;
console.log(`\n${results.length - failed}/${results.length} passed`);
process.exit(failed ? 1 : 0);
