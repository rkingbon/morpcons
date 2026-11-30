import { test } from 'node:test';
import assert from 'node:assert/strict';
import { unique } from '../packages/morpcons/src/unique/index.js';
import { icons } from '../packages/morpcons/src/icons/index.js';
import { createMorpCon, getMorpCon, toSVG } from '../packages/morpcons/src/core.js';
import { align, blob, ellipsePts, resample } from '../packages/morpcons/src/shapes.js';

/* ---------- minimal DOM with a controllable clock ---------- */
class Node {
  constructor(tag) {
    this.tagName = tag;
    this.attributes = {};
    this.children = [];
    this.style = {};
    this._text = '';
    this.listeners = {};
  }
  setAttribute(k, v) { this.attributes[k] = String(v); }
  getAttribute(k) { return this.attributes[k] ?? null; }
  removeAttribute(k) { delete this.attributes[k]; }
  appendChild(c) { this.children.push(c); return c; }
  set textContent(v) { this._text = String(v); this.children = []; }
  get textContent() { return this._text; }
  addEventListener(t, fn) { (this.listeners[t] ||= new Set()).add(fn); }
  removeEventListener(t, fn) { this.listeners[t]?.delete(fn); }
  dispatchEvent(e) { this.listeners[e.type]?.forEach((fn) => fn(e)); return true; }
  walk(fn) { fn(this); this.children.forEach((c) => c.walk(fn)); }
}
function env() {
  let now = 0;
  let queue = [];
  const win = {
    performance: { now: () => now },
    matchMedia: () => ({ matches: false }),
    requestAnimationFrame: (cb) => { queue.push(cb); return queue.length; },
    cancelAnimationFrame: () => { queue = []; },
  };
  const host = new Node('span');
  host.ownerDocument = { defaultView: win, createElementNS: (_, t) => new Node(t) };
  const step = (ms = 16) => { now += ms; const q = queue; queue = []; q.forEach((cb) => cb(now)); };
  return { host, step };
}
globalThis.CustomEvent ??= class { constructor(type, init) { this.type = type; this.detail = init?.detail; } };
const pathsOf = (host) => { const out = []; host.walk((n) => n.tagName === 'path' && out.push(n)); return out; };
const badValue = (host) => {
  let bad = null;
  host.walk((n) => { for (const [k, v] of Object.entries(n.attributes)) if (/NaN|undefined|Infinity/.test(v)) bad = `${n.tagName}[${k}]=${v}`; });
  return bad;
};

const CATEGORIES = ['nature', 'weather', 'communication', 'work', 'commerce', 'tech', 'lifestyle', 'travel'];

/* ---------- catalog ---------- */
test('unique pack: 88 icons, 10 free, 11 per category, no name shared with the 200 icons', () => {
  assert.equal(unique.length, 88);
  assert.equal(new Set(unique.map((i) => i.name)).size, 88);
  assert.equal(unique.filter((i) => i.tier === 'free').length, 10);
  const names = new Set(icons.map((i) => i.name));
  for (const u of unique) {
    assert.ok(!names.has(u.name), `${u.name} clashes with a regular icon`);
    assert.equal(getMorpCon(u.name), u);
  }
  for (const c of CATEGORIES) assert.equal(unique.filter((u) => u.category === c).length, 11, `${c}: 11 icons`);
});

test('unique pack: complete metadata', () => {
  for (const u of unique) {
    assert.match(u.name, /^[a-z0-9]+(-[a-z0-9]+)*$/, `${u.name}: kebab-case name`);
    assert.ok(u.title && u.title !== u.name, `${u.name}: title`);
    assert.ok(CATEGORIES.includes(u.category), `${u.name}: category ${u.category}`);
    assert.ok(u.tags.length >= 6, `${u.name}: at least 6 tags`);
    assert.ok(u.states.length >= 2, `${u.name}: states`);
  }
});

/* ---------- every icon, every state, every transition ---------- */
for (const icon of unique) {
  test(`${icon.name}: every state renders and every transition lands on its target`, () => {
    for (const s of icon.states) assert.doesNotMatch(toSVG(icon, { state: s, size: 32 }), /NaN|undefined|Infinity/, s);
    const { host, step } = env();
    const ctrl = createMorpCon(host, { icon });
    for (const from of icon.states) {
      for (const to of icon.states) {
        if (from === to) continue;
        ctrl.setState(from, { animate: false });
        ctrl.setState(to);
        for (let i = 0; i < 70; i++) {
          step(16);
          const bad = badValue(host);
          assert.equal(bad, null, `${from}>${to}: ${bad}`);
        }
        const expected = toSVG(icon, { state: to });
        for (const p of pathsOf(host)) assert.ok(expected.includes(`d="${p.getAttribute('d')}"`), `${from}>${to}: path did not land`);
      }
    }
    ctrl.destroy();
  });
}

/* ---------- blob helpers ---------- */
test('blob: structure depends only on point count, so any two blobs morph', () => {
  const shape = (d) => d.replace(/-?\d+(\.\d+)?/g, '#');
  const a = blob(ellipsePts(12, 12, 8, 8, 10));
  const b = blob([[3, 3, 0], [21, 3, 0], [21, 21], [12, 18], [3, 21], [4, 12], [6, 6, 0.5], [10, 4], [14, 4], [18, 6]]);
  assert.equal(shape(a), shape(b));
  assert.match(a, /^M [\d.]+ [\d.]+( C( -?[\d.]+){6}){10} Z$/);
  assert.match(blob([[2, 2], [12, 6], [22, 2]], { closed: false }), /^M 2 2( C( -?[\d.]+){6}){2}$/);
  // A sharp point (k = 0) has its control points on the point itself.
  assert.match(blob([[2, 2, 0], [20, 2, 0], [11, 20, 0]]), /^M 2 2 C 2 2 20 2 20 2/);
});

test('resample keeps original points and reaches the count; align lines points up', () => {
  const tri = [[2, 20, 0], [12, 2, 0], [22, 20, 0]];
  const r = resample(tri, 9);
  assert.equal(r.length, 9);
  for (const p of tri) assert.ok(r.some((q) => q[0] === p[0] && q[1] === p[1]), 'original kept');
  const target = ellipsePts(12, 12, 9, 9, 6);
  const shifted = [...target.slice(2), ...target.slice(0, 2)].reverse();
  assert.deepEqual(align(shifted, target), target);
  assert.throws(() => align(tri, target), /3 points vs 6/);
});
