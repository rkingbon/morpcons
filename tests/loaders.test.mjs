import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loaders } from '../packages/morpcons/src/loaders/index.js';
import { createLoader, defineLoader, getLoader, listLoaders, loaderSVG } from '../packages/morpcons/src/loader.js';
import { circle } from '../packages/morpcons/src/shapes.js';

/* ---------- minimal DOM with a controllable clock ---------- */
class Node {
  constructor(tag) { this.tagName = tag; this.attributes = {}; this.children = []; this.style = {}; this._text = ''; }
  setAttribute(k, v) { this.attributes[k] = String(v); }
  getAttribute(k) { return this.attributes[k] ?? null; }
  removeAttribute(k) { delete this.attributes[k]; }
  appendChild(c) { this.children.push(c); return c; }
  set textContent(v) { this._text = String(v); this.children = []; }
  get textContent() { return this._text; }
  walk(fn) { fn(this); this.children.forEach((c) => c.walk(fn)); }
}
function env({ reduced = false } = {}) {
  let now = 0;
  let queue = [];
  const win = {
    performance: { now: () => now },
    matchMedia: () => ({ matches: reduced }),
    requestAnimationFrame: (cb) => { queue.push(cb); return queue.length; },
    cancelAnimationFrame: () => { queue = []; },
  };
  const host = new Node('span');
  host.ownerDocument = { defaultView: win, createElementNS: (_, t) => new Node(t) };
  const step = (ms = 16) => { now += ms; const q = queue; queue = []; q.forEach((cb) => cb(now)); };
  return { host, step, pending: () => queue.length };
}
const bad = (host) => {
  let b = null;
  host.walk((n) => { for (const [k, v] of Object.entries(n.attributes)) if (/NaN|undefined|Infinity/.test(v)) b = `${n.tagName}[${k}]=${v}`; });
  return b;
};

/* ---------- catalog ---------- */
test('loaders pack: 60 unique loaders, all registered, 10 free', () => {
  assert.equal(loaders.length, 60);
  assert.equal(new Set(loaders.map((l) => l.name)).size, 60);
  assert.equal(listLoaders().length, 60);
  assert.equal(loaders.filter((l) => l.tier === 'free').length, 10);
  for (const l of loaders) {
    assert.equal(getLoader(l.name), l);
    assert.ok(l.title && l.title !== l.name, `${l.name}: human title`);
    assert.ok(l.tags.length >= 3, `${l.name}: tags`);
  }
});

test('defineLoader rejects broken definitions with clear errors', () => {
  const parts = { a: { d: circle(12, 12, 9) } };
  assert.throws(() => defineLoader({ name: 'x', parts, frame: 1 }), /must be a function/);
  assert.throws(() => defineLoader({ name: 'x', parts, frame: () => ({ b: {} }) }), /unknown part "b"/);
  assert.throws(() => defineLoader({ name: 'x', parts, frame: () => ({ a: { spin: 1 } }) }), /unknown key "spin"/);
  assert.throws(() => defineLoader({ name: 'x', parts, frame: (p) => ({ a: { x: p / 0 - Infinity } }) }), /invalid "x"/);
  assert.throws(() => defineLoader({ name: 'x', parts: { a: { d: 'M 0 0', wobble: 1 } }, frame: () => ({}) }), /unknown key "wobble"/);
});

/* ---------- every loader ---------- */
for (const l of loaders) {
  test(`${l.name}: valid SVG across the whole cycle`, () => {
    for (let i = 0; i < 48; i++) {
      const svg = loaderSVG(l, { progress: i / 48, size: 32 });
      assert.doesNotMatch(svg, /NaN|undefined|Infinity/, `p=${i / 48}`);
    }
    assert.match(loaderSVG(l), /aria-hidden="true"/);
    assert.match(loaderSVG(l, { title: 'Loading' }), /role="img"[^>]*>.*<title>Loading<\/title>/);
  });

  test(`${l.name}: runs live without invalid values`, () => {
    const { host, step } = env();
    const ctrl = createLoader(host, { loader: l });
    for (let i = 0; i < 120; i++) {
      step(16);
      assert.equal(bad(host), null);
    }
    ctrl.destroy();
  });
}

/* ---------- runtime ---------- */
test('pause stops frames, play resumes them', () => {
  const { host, step, pending } = env();
  const ctrl = createLoader(host, { name: 'ring' });
  step(16);
  assert.ok(pending() > 0);
  ctrl.pause();
  assert.equal(pending(), 0);
  assert.equal(ctrl.playing, false);
  ctrl.play();
  assert.ok(pending() > 0);
  ctrl.destroy();
});

test('reduced motion: "slow" keeps moving, "static" shows the still frame', () => {
  const slow = env({ reduced: true });
  const a = createLoader(slow.host, { name: 'ring' });
  assert.ok(slow.pending() > 0, 'slow still animates');
  a.destroy();

  const still = env({ reduced: true });
  createLoader(still.host, { name: 'ring', reducedMotion: 'static' });
  assert.equal(still.pending(), 0, 'static does not animate');
  const d = still.host.children[0].children[1].getAttribute('stroke-dasharray');
  assert.ok(loaderSVG('ring').includes(`stroke-dasharray="${d}"`), 'renders the still frame');
});

test('unknown loader throws a helpful error', () => {
  assert.throws(() => loaderSVG('nope'), /import 'morpcons\/loaders\/nope'/);
});
