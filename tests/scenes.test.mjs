import { test } from 'node:test';
import assert from 'node:assert/strict';
import { scenes } from '../packages/motivegrids/src/scenes/index.js';
import { createScene, defineScene, resolveData } from '../packages/motivegrids/src/core.js';

/* ---------- a minimal DOM, enough for the runtime and scenes to render ---------- */
class FakeNode {
  constructor(tag, doc) {
    this.tagName = tag;
    this.ownerDocument = doc;
    this.children = [];
    this.attributes = {};
    this.dataset = {};
    this.parentNode = null;
    this._text = '';
    const props = {};
    this.style = {
      setProperty: (k, v) => (props[k] = v),
      removeProperty: (k) => delete props[k],
      getPropertyValue: (k) => props[k],
    };
  }
  setAttribute(k, v) { this.attributes[k] = String(v); }
  getAttribute(k) { return this.attributes[k] ?? null; }
  appendChild(c) { c.parentNode = this; this.children.push(c); return c; }
  append(...cs) { cs.forEach((c) => this.appendChild(c)); }
  insertBefore(c, ref) { c.parentNode = this; const i = this.children.indexOf(ref); if (i < 0) this.children.push(c); else this.children.splice(i, 0, c); return c; }
  get firstChild() { return this.children[0] ?? null; }
  get id() { return this.attributes.id ?? ''; }
  set id(v) { this.attributes.id = String(v); }
  remove() { if (this.parentNode) this.parentNode.children = this.parentNode.children.filter((c) => c !== this); }
  set textContent(v) { this._text = String(v); if (v === '') this.children = []; }
  get textContent() { return this._text + this.children.map((c) => c.textContent).join(''); }
  set className(v) { this.attributes.class = v; }
  dispatchEvent() { return true; }
  getTotalLength() { return 100; }
  getPointAtLength() { return { x: 0, y: 0 }; }
  getComputedTextLength() { return 40; }
  getBBox() { return { x: 0, y: 0, width: 40, height: 12 }; }
  walk(fn) { fn(this); this.children.forEach((c) => c.walk(fn)); }
}
function fakeDocument() {
  const doc = {
    createElement: (t) => new FakeNode(t, doc),
    createElementNS: (_, t) => new FakeNode(t, doc),
    getElementById: () => null,
    defaultView: {
      matchMedia: () => ({ matches: false, addEventListener() {}, removeEventListener() {} }),
      requestAnimationFrame: () => 1,
      cancelAnimationFrame() {},
    },
  };
  doc.head = new FakeNode('head', doc);
  return doc;
}
globalThis.CustomEvent ??= class CustomEvent { constructor(type, init) { this.type = type; this.detail = init?.detail; } };

/* ---------- catalog shape ---------- */
test('catalog: 12 scenes, 6 industries, exactly 3 free', () => {
  assert.equal(scenes.length, 12);
  assert.equal(new Set(scenes.map((s) => s.id)).size, 12, 'unique ids');
  assert.equal(new Set(scenes.map((s) => s.industry)).size, 6);
  const free = scenes.filter((s) => s.tier === 'free').map((s) => s.id).sort();
  assert.deepEqual(free, ['appointment-booking', 'order-journey', 'pond-health']);
  for (const ind of new Set(scenes.map((s) => s.industry))) {
    assert.equal(scenes.filter((s) => s.industry === ind).length, 2, `two scenes in ${ind}`);
  }
});

for (const def of scenes) {
  test(`scene ${def.id}: metadata and fields are valid`, () => {
    assert.ok(def.summary && def.description && def.tags.length, 'has copy and tags');
    assert.ok(def.duration >= 3000 && def.duration <= 7500, 'duration 3–7.5s');
    assert.ok(def.staticTime > 0 && def.staticTime <= def.duration, 'static frame inside duration');
    assert.deepEqual([...def.viewBox], [480, 320]);
    assert.equal(typeof def.describe, 'function');
    for (const f of def.fields) {
      assert.ok(['number', 'text', 'select', 'boolean'].includes(f.type), `${f.key} type`);
      if (f.type === 'number') {
        assert.ok(f.default >= (f.min ?? -Infinity) && f.default <= (f.max ?? Infinity), `${f.key} default in range`);
      }
      if (f.type === 'select') {
        const values = f.options.map((o) => (typeof o === 'object' ? o.value : o));
        assert.ok(values.includes(f.default), `${f.key} default is an option`);
        assert.ok(values.every((v) => typeof v === 'string'), `${f.key} options are strings`);
      }
    }
    const text = def.describe(resolveData(def, {}), def.labels);
    assert.ok(typeof text === 'string' && text.length > 10 && !/undefined|NaN/.test(text), 'describe() text');
  });

  test(`scene ${def.id}: renders every frame without errors, NaN or undefined`, () => {
    const doc = fakeDocument();
    const host = new FakeNode('div', doc);
    const datasets = [{}, Object.fromEntries(def.fields.map((f) => [f.key,
      f.type === 'number' ? f.max ?? f.default : f.type === 'text' ? 'A very long value that should be truncated safely' : f.default]))];
    for (const data of datasets) {
      const ctrl = createScene(host, { scene: def, data, autoplay: false, theme: 'dark' });
      for (let t = 0; t <= def.duration; t += 97) ctrl.seek(t);
      ctrl.seek(def.duration);
      let bad = null;
      ctrl.element.walk((n) => {
        for (const [k, v] of Object.entries(n.attributes)) if (/NaN|undefined/.test(v)) bad = `${n.tagName}[${k}]=${v}`;
        if (/NaN|undefined/.test(n._text)) bad = `${n.tagName} text=${n._text}`;
      });
      assert.equal(bad, null, `bad output with data ${JSON.stringify(data)}`);
      ctrl.destroy();
    }
  });
}

/* ---------- runtime behaviour ---------- */
test('resolveData clamps numbers and rejects unknown select values', () => {
  const def = defineScene({
    id: 't', title: 'T', duration: 1000, viewBox: [480, 320], build: () => ({ render() {} }),
    fields: [
      { key: 'n', label: 'n', type: 'number', min: 0, max: 10, default: 5 },
      { key: 's', label: 's', type: 'select', default: 'a', options: [{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }] },
    ],
  });
  assert.deepEqual(resolveData(def, { n: 99, s: 'b' }), { n: 10, s: 'b' });
  assert.deepEqual(resolveData(def, { n: 'abc', s: 'zzz' }), { n: 5, s: 'a' });
});

test('defineScene validates required keys', () => {
  assert.throws(() => defineScene({ id: 'x' }), /missing/);
});

test('controller: static frame, seek clamp, events and update', () => {
  const doc = fakeDocument();
  const host = new FakeNode('div', doc);
  const def = scenes[0];
  const seen = [];
  const ctrl = createScene(host, { scene: def, autoplay: false, onReady: () => seen.push('ready') });
  assert.deepEqual(seen, ['ready']);
  assert.equal(ctrl.state.time, def.staticTime, 'non-autoplay shows static frame');
  ctrl.seek(1e9);
  assert.equal(ctrl.state.time, def.duration);
  ctrl.on('play', () => seen.push('play'));
  ctrl.play();
  assert.equal(ctrl.state.playing, true);
  assert.equal(ctrl.state.time, 0, 'play after the end restarts');
  ctrl.pause();
  assert.equal(ctrl.state.playing, false);
  ctrl.update({ theme: 'dark', colors: { accent2: '#ff0000' } });
  assert.equal(ctrl.element.dataset.mgTheme, 'dark');
  assert.equal(ctrl.element.style.getPropertyValue('--mg-accent-2'), '#ff0000');
  assert.deepEqual(seen, ['ready', 'play']);
  ctrl.destroy();
});

test('reduced motion: no autoplay, static frame shown, explicit play still works, "ignore" opts out', () => {
  const doc = fakeDocument();
  doc.defaultView.matchMedia = () => ({ matches: true, addEventListener() {}, removeEventListener() {} });
  const def = scenes[0];
  const ctrl = createScene(new FakeNode('div', doc), { scene: def, autoplay: true });
  assert.equal(ctrl.state.playing, false);
  assert.equal(ctrl.state.time, def.staticTime);
  assert.equal(ctrl.state.reducedMotion, true);
  ctrl.replay();
  assert.equal(ctrl.state.playing, true, 'explicit replay plays');
  const opted = createScene(new FakeNode('div', doc), { scene: def, autoplay: true, reducedMotion: 'ignore' });
  assert.equal(opted.state.playing, true);
});
