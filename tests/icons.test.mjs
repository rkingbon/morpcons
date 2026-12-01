import { test } from 'node:test';
import { readdirSync, readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { icons } from '../packages/morpcons/src/icons/index.js';
import { createMorpCon, defineMorpCon, getMorpCon, listMorpCons, toSVG } from '../packages/morpcons/src/core.js';
import { line } from '../packages/morpcons/src/shapes.js';
import { categoryIds } from '../src/lib/categories.js';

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
function env({ reduced = false } = {}) {
  let now = 0;
  let queue = [];
  const win = {
    performance: { now: () => now },
    matchMedia: () => ({ matches: reduced }),
    requestAnimationFrame: (cb) => { queue.push(cb); return queue.length; },
    cancelAnimationFrame: () => { queue = []; },
  };
  const doc = { defaultView: win, createElementNS: (_, t) => new Node(t) };
  const host = new Node('span');
  host.ownerDocument = doc;
  const step = (ms = 16) => {
    now += ms;
    const q = queue;
    queue = [];
    q.forEach((cb) => cb(now));
  };
  return { host, step, pending: () => queue.length };
}
globalThis.CustomEvent ??= class { constructor(type, init) { this.type = type; this.detail = init?.detail; } };

const pathsOf = (host) => {
  const out = [];
  host.walk((n) => n.tagName === 'path' && out.push(n));
  return out;
};
const badValue = (host) => {
  let bad = null;
  host.walk((n) => {
    for (const [k, v] of Object.entries(n.attributes)) if (/NaN|undefined|Infinity/.test(v)) bad = `${n.tagName}[${k}]=${v}`;
  });
  return bad;
};

/* ---------- catalog ---------- */
test('catalog: at least 200 icons, names unique, all registered', () => {
  assert.ok(icons.length >= 200, `${icons.length} icons`);
  assert.equal(new Set(icons.map((i) => i.name)).size, icons.length);
  assert.equal(listMorpCons().length, icons.length);
  for (const i of icons) assert.equal(getMorpCon(i.name), i);
});

test('icons drawn from the plan keep their planned category, states and tier', () => {
  // The overall ~20% free share is enforced on the whole plan by `npm run plan:check`;
  // while the plan is only partly drawn, the drawn share can differ.
  const dir = new URL('../plan/icons/', import.meta.url);
  const planned = new Map();
  for (const f of readdirSync(dir)) for (const e of JSON.parse(readFileSync(new URL(f, dir), 'utf8')).icons) planned.set(e.name, { ...e, category: f.replace(/\.json$/, '') });
  for (const i of icons) {
    const p = planned.get(i.name);
    if (!p) continue; // one of the original 200
    assert.equal(i.category, p.category, `${i.name}: category`);
    assert.equal(i.tier, p.tier, `${i.name}: tier`);
    assert.deepEqual([...i.states], p.states, `${i.name}: states`);
  }
});

test('every icon has complete metadata', () => {
  for (const i of icons) {
    assert.match(i.name, /^[a-z0-9]+(-[a-z0-9]+)*$/, `${i.name}: kebab-case name`);
    assert.ok(i.title && i.title !== i.name, `${i.name}: human title`);
    assert.ok(['free', 'paid'].includes(i.tier), `${i.name}: tier`);
    assert.ok(categoryIds.includes(i.category), `${i.name}: category "${i.category}" is in src/lib/categories.js`);
    assert.ok(i.tags.length >= 3, `${i.name}: at least 3 tags`);
  }
});

test('defineMorpCon rejects paths that cannot morph and unknown keys', () => {
  assert.throws(
    () => defineMorpCon({ name: 'x', states: ['a', 'b'], parts: { p: { d: line(0, 0, 1, 1), b: { d: 'M 0 0 L 1 1 L 2 2' } } } }),
    /different structure/,
  );
  assert.throws(() => defineMorpCon({ name: 'x', states: ['a', 'b'], parts: { p: { d: line(0, 0, 1, 1), c: {} } } }), /unknown key or state "c"/);
  assert.throws(() => defineMorpCon({ name: 'x', states: ['a'], parts: {} }), /at least two states/);
  assert.throws(
    () => defineMorpCon({ name: 'x', states: ['a', 'b'], parts: { p: { d: line(0, 0, 1, 1) } }, transitions: { 'a>b': { p: { delay: 0.5, span: 0.6 } } } }),
    /delay \+ span = 1\.1/,
  );
  assert.throws(() => defineMorpCon({ name: 'x', states: ['a', 'b'], parts: { p: { d: line(0, 0, 1, 1) } }, timing: { q: {} } }), /unknown part "q"/);
  assert.throws(() => defineMorpCon({ name: 'x', states: ['a', 'b'], parts: { p: { d: line(0, 0, 1, 1) } }, transitions: { 'a>c': {} } }), /must be/);
});

/* ---------- every icon, every state, every transition ---------- */
for (const icon of icons) {
  test(`${icon.name}: static SVG for every state is valid`, () => {
    for (const s of icon.states) {
      const svg = toSVG(icon, { state: s, size: 32, strokeWidth: 1.75 });
      assert.match(svg, new RegExp(`data-state="${s}"`));
      assert.doesNotMatch(svg, /NaN|undefined|Infinity/);
      assert.match(svg, /aria-hidden="true"/);
    }
    assert.match(toSVG(icon, { title: 'Label' }), /role="img"[^>]*>.*<title>Label<\/title>/);
  });

  test(`${icon.name}: every transition animates cleanly and lands exactly on the target`, () => {
    const { host, step } = env();
    const ctrl = createMorpCon(host, { icon });
    for (const from of icon.states) {
      for (const to of icon.states) {
        if (from === to) continue;
        ctrl.setState(from, { animate: false });
        ctrl.setState(to);
        for (let i = 0; i < 80; i++) {
          step(16);
          const bad = badValue(host);
          assert.equal(bad, null, `${from}>${to}: ${bad}`);
        }
        // Compare with the static render of the target state (ignoring looping rotation).
        const expected = toSVG(icon, { state: to });
        for (const p of pathsOf(host)) {
          const d = p.getAttribute('d');
          assert.ok(expected.includes(`d="${d}"`), `${from}>${to}: path did not land on target (${d.slice(0, 40)}…)`);
        }
      }
    }
    ctrl.destroy();
  });
}

/* ---------- runtime behaviour ---------- */
test('interrupting a transition reverses smoothly from the current shape', () => {
  const { host, step } = env();
  const ctrl = createMorpCon(host, { icon: 'menu' });
  ctrl.setState('close');
  step(16 * 6);
  const mid = pathsOf(host)[0].getAttribute('d');
  ctrl.setState('menu');
  step(16);
  const after = pathsOf(host)[0].getAttribute('d');
  const nums = (d) => d.match(/-?\d+(\.\d+)?/g).map(Number);
  const jump = Math.max(...nums(mid).map((n, i) => Math.abs(n - nums(after)[i])));
  assert.ok(jump < 3, `no jump on reversal (max delta ${jump})`);
});

test('reduced motion: state changes are instant and loops do not run', () => {
  const { host, pending } = env({ reduced: true });
  const ctrl = createMorpCon(host, { icon: 'status' });
  assert.equal(pending(), 0, 'loading loop does not run');
  ctrl.setState('success');
  assert.equal(pending(), 0, 'no animation frames');
  assert.ok(toSVG('status', { state: 'success' }).includes(`d="${pathsOf(host)[1].getAttribute('d')}"`));
});

test('loops run in looping states and stop after leaving them', () => {
  const { host, step, pending } = env();
  const ctrl = createMorpCon(host, { icon: 'refresh' });
  ctrl.setState('syncing');
  for (let i = 0; i < 60; i++) step(16);
  assert.ok(pending() > 0, 'syncing keeps animating');
  ctrl.setState('synced');
  for (let i = 0; i < 80; i++) step(16);
  assert.equal(pending(), 0, 'synced stops after the transition');
});

test('trigger="click" cycles states and fires change events', () => {
  const { host, step } = env();
  const seen = [];
  const ctrl = createMorpCon(host, { icon: 'download', trigger: 'click', onChange: (e) => seen.push(`${e.from}>${e.to}`) });
  host.dispatchEvent({ type: 'click' });
  host.dispatchEvent({ type: 'click' });
  step(16);
  assert.equal(ctrl.state, 'done');
  assert.deepEqual(seen, ['idle>loading', 'loading>done']);
  ctrl.destroy();
});

test('unknown state warns instead of throwing; unknown icon throws a helpful error', () => {
  const { host } = env();
  const ctrl = createMorpCon(host, { icon: 'copy' });
  const warn = console.warn;
  let msg = '';
  console.warn = (m) => (msg = m);
  ctrl.setState('nope');
  console.warn = warn;
  assert.match(msg, /no state "nope"/);
  assert.throws(() => toSVG('does-not-exist'), /import 'morpcons\/icons\/does-not-exist'/);
});
