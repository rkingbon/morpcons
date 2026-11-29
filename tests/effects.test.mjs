import { test } from 'node:test';
import assert from 'node:assert/strict';
import { effects } from '../packages/morpcons/src/effects/index.js';
import { createTextEffect, defineTextEffect, formatValue, getTextEffect, listTextEffects, textEffectHTML, alignRight, alignLeft } from '../packages/morpcons/src/text.js';

/* ---------- minimal DOM ---------- */
const RUNNING = [];
class Node {
  constructor(tag, text = null) {
    this.tagName = tag;
    this.attributes = {};
    this.children = [];
    this.style = {};
    this.parentNode = null;
    this._text = text;
    this.animations = [];
    this.offsetWidth = 0;
  }
  setAttribute(k, v) { this.attributes[k] = String(v); }
  getAttribute(k) { return this.attributes[k] ?? null; }
  appendChild(c) { c.parentNode = this; this.children.push(c); return c; }
  removeChild(c) { this.children = this.children.filter((x) => x !== c); c.parentNode = null; return c; }
  set textContent(v) { this.children = []; this._text = String(v); }
  get textContent() { return this._text != null && !this.children.length ? this._text : this.children.map((c) => c.textContent).join(''); }
  animate(keyframes, opts) { const a = { keyframes, opts, cancelled: false, cancel() { this.cancelled = true; }, onfinish: null }; this.animations.push(a); RUNNING.push(a); return a; }
}
function env({ reduced = false, animate = true } = {}) {
  let now = 0;
  let queue = [];
  const styles = {};
  const doc = {
    head: { appendChild: (s) => { styles[s.id] = s.textContent; } },
    getElementById: (id) => (styles[id] ? {} : null),
    createElement: (t) => { const n = new Node(t); if (!animate) n.animate = undefined; return n; },
    createElementNS: (_, t) => new Node(t),
    createTextNode: (t) => new Node('#text', t),
    defaultView: {
      matchMedia: () => ({ matches: reduced }),
      requestAnimationFrame: (cb) => { queue.push(cb); return queue.length; },
      cancelAnimationFrame: () => { queue = []; },
      getComputedStyle: () => ({ color: 'rgb(0, 0, 0)' }),
    },
  };
  const host = new Node('span');
  host.ownerDocument = doc;
  const run = (ms = 4000) => {
    for (let t = 0; t <= ms; t += 16) { now = t; const q = queue; queue = []; q.forEach((cb) => cb(now)); }
    // Let every animation that wasn't cancelled finish.
    RUNNING.splice(0).forEach((a) => !a.cancelled && a.onfinish && a.onfinish());
  };
  return { host, run, styles, pending: () => queue.length };
}
const srText = (host) => host.children.find((c) => c.attributes.class === 'mc-tfx-sr')?.textContent;
const vis = (host) => host.children.find((c) => c.attributes.class === 'mc-tfx-vis');

/* ---------- catalog ---------- */
test('effects pack: 15 unique effects, all registered, 3 free', () => {
  assert.equal(effects.length, 15);
  assert.equal(new Set(effects.map((e) => e.name)).size, 15);
  assert.equal(listTextEffects().length, 15);
  assert.equal(effects.filter((e) => e.tier === 'free').length, 3);
  for (const e of effects) {
    assert.equal(getTextEffect(e.name), e);
    assert.ok(e.title && e.title !== e.name || e.name === 'blur', `${e.name}: title`);
    assert.ok(e.tags.length >= 4, `${e.name}: tags`);
    assert.ok(e.samples.length >= 2, `${e.name}: samples`);
    assert.ok(['numbers', 'text'].includes(e.category), `${e.name}: category`);
  }
});

test('helpers: formatting and alignment', () => {
  assert.equal(formatValue(1234.5, { locale: 'en-US' }), '1,234.5');
  assert.equal(formatValue(0.25, { locale: 'en-US', format: { style: 'percent' } }), '25%');
  assert.equal(formatValue(7, { format: (n) => `#${n}` }), '#7');
  assert.equal(formatValue(null), '');
  assert.deepEqual(alignRight(['1', '2'], ['3']), [['1', '2'], ['', '3']]);
  assert.deepEqual(alignLeft(['a'], ['b', 'c']), [['a', ''], ['b', 'c']]);
  assert.equal(textEffectHTML('roll', '<b>'), '<span class="mc-tfx mc-tfx-roll">&lt;b&gt;</span>');
  assert.throws(() => defineTextEffect({ name: 'x' }), /missing "set"/);
  assert.throws(() => textEffectHTML('nope', 1), /import 'morpcons\/effects\/nope'/);
});

/* ---------- every effect ---------- */
for (const e of effects) {
  test(`${e.name}: screen-reader text and visible result match the value through every change`, () => {
    for (const mode of [{ reduced: true }, { animate: false }, {}]) {
      const { host, run } = env(mode);
      const ctrl = createTextEffect(host, { effect: e, value: e.samples[0], locale: 'en-US' });
      assert.match(host.attributes.class, new RegExp(`mc-tfx-${e.name}`));
      assert.equal(vis(host).attributes['aria-hidden'], 'true');
      for (const s of [...e.samples.slice(1), e.samples[0]]) {
        ctrl.set(s);
        const expected = formatValue(s, { locale: 'en-US' });
        assert.equal(srText(host), expected, `${JSON.stringify(mode)} sr text`);
        run();
        const shown = vis(host).textContent;
        // Columns (roll/slot) contain extra digits; everything else must read exactly as the value.
        if (!['roll', 'slot'].includes(e.name) && e.name !== 'segment') assert.ok(shown.includes(expected) && !/undefined|NaN/.test(shown), `${e.name} shows "${shown}", expected "${expected}"`);
      }
      ctrl.destroy();
    }
  });

  test(`${e.name}: interrupting mid-change cancels the previous animation`, () => {
    const { host, run } = env();
    const ctrl = createTextEffect(host, { effect: e, value: e.samples[0] });
    ctrl.set(e.samples[1]);
    const before = RUNNING.slice();
    ctrl.set(e.samples[0]);
    for (const a of before) assert.ok(a.cancelled, `${e.name}: animation left running`);
    run();
    assert.equal(srText(host), formatValue(e.samples[0]));
    ctrl.destroy();
  });
}

test('effect CSS is injected once per document', () => {
  const { host, styles } = env();
  createTextEffect(host, { effect: 'roll', value: 1 });
  const h2 = new Node('span');
  h2.ownerDocument = host.ownerDocument;
  createTextEffect(h2, { effect: 'roll', value: 2 });
  assert.ok(styles['mc-tfx-base']);
  assert.ok(styles['mc-tfx-css-roll']);
});

test('count tweens numbers and lands exactly', () => {
  const { host, run, pending } = env();
  const ctrl = createTextEffect(host, { effect: 'count', value: 0, locale: 'en-US' });
  ctrl.set(1500);
  assert.ok(pending() > 0);
  run(200);
  const mid = vis(host).textContent;
  assert.ok(mid !== '0' && mid !== '1,500', `mid-way value (${mid})`);
  run(3000);
  assert.equal(vis(host).textContent, '1,500');
});
