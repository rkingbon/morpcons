/**
 * MorpCons text & number effects: animate a piece of text (or a formatted
 * number) when its value changes.
 *
 * An effect is `{ name, set(ctx, change) }`. The engine keeps an accessible,
 * visually hidden copy of the current text for screen readers and gives the
 * effect an aria-hidden layer (`ctx.vis`) to draw into, plus helpers that are
 * cancelled automatically when the value changes again.
 */

const registry = new Map();
const listeners = new Set();

export function defineTextEffect(def) {
  for (const key of ['name', 'set']) {
    if (def[key] == null) throw new Error(`[morpcons] Text effect definition is missing "${key}".`);
  }
  if (typeof def.set !== 'function') throw new Error(`[morpcons] Text effect "${def.name}": "set" must be a function.`);
  return Object.freeze({
    tier: 'free',
    category: 'text',
    tags: [],
    duration: 700,
    stagger: 30,
    css: '',
    samples: ['Hello', 'World'],
    ...def,
    kind: 'text-effect',
    title: def.title || def.name,
  });
}

export function registerTextEffect(...defs) {
  for (const def of defs.flat()) {
    if (!def || def.kind !== 'text-effect') throw new Error('[morpcons] registerTextEffect() expects effects created with defineTextEffect().');
    registry.set(def.name, def);
  }
  listeners.forEach((fn) => fn());
  return defs.length === 1 ? defs[0] : defs;
}

export const getTextEffect = (name) => registry.get(name);
export const listTextEffects = () => [...registry.values()];

/** @internal */
export function onTextEffectRegister(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function resolve(effectOrName) {
  if (effectOrName && typeof effectOrName === 'object') return effectOrName;
  const def = registry.get(effectOrName);
  if (!def) throw new Error(`[morpcons] Unknown text effect "${effectOrName}". Import it first: import 'morpcons/effects/${effectOrName}';`);
  return def;
}

/* ------------------------------------------------------------------ */
/* Helpers shared by effects                                           */
/* ------------------------------------------------------------------ */

/** Split into user-perceived characters (keeps emoji and accents together where the platform allows). */
export function chars(text) {
  const s = String(text);
  if (typeof Intl !== 'undefined' && Intl.Segmenter) return [...new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(s)].map((x) => x.segment);
  return Array.from(s);
}

/** Pad two char arrays on the left so their last characters line up (for numbers). */
export function alignRight(a, b) {
  const n = Math.max(a.length, b.length);
  return [[...Array(n - a.length).fill(''), ...a], [...Array(n - b.length).fill(''), ...b]];
}

/** Pad two char arrays on the right so their first characters line up (for text). */
export function alignLeft(a, b) {
  const n = Math.max(a.length, b.length);
  return [[...a, ...Array(n - a.length).fill('')], [...b, ...Array(n - b.length).fill('')]];
}

export const isDigit = (c) => c >= '0' && c <= '9' && c.length === 1;

/** Format a number with Intl.NumberFormat options or a function; strings pass through. */
export function formatValue(value, opts = {}) {
  if (typeof value === 'number') {
    if (typeof opts.format === 'function') return String(opts.format(value));
    try {
      return new Intl.NumberFormat(opts.locale, opts.format || undefined).format(value);
    } catch {
      return String(value);
    }
  }
  return value == null ? '' : String(value);
}

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

/** Static markup for server rendering and the first paint. */
export function textEffectHTML(effectOrName, value, options = {}) {
  const def = resolve(effectOrName);
  return `<span class="mc-tfx mc-tfx-${def.name}">${esc(formatValue(value, options))}</span>`;
}

const BASE_CSS = `
.mc-tfx{display:inline-block;position:relative;white-space:pre;font-variant-numeric:tabular-nums;vertical-align:baseline}
.mc-tfx-sr{position:absolute!important;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}
.mc-tfx-vis{display:inline-block;position:relative;white-space:pre}
.mc-tfx-ghost{position:absolute;left:0;top:0;white-space:pre;pointer-events:none}
.mc-tfx-ch{display:inline-block;white-space:pre}
`;

function injectCSS(doc, id, css) {
  if (!css || !doc || !doc.head || typeof doc.getElementById !== 'function' || doc.getElementById(id)) return;
  const s = doc.createElement('style');
  s.id = id;
  s.textContent = css;
  doc.head.appendChild(s);
}

/* ------------------------------------------------------------------ */
/* Live effect                                                         */
/* ------------------------------------------------------------------ */

const OPTION_DEFAULTS = { duration: null, stagger: null, delay: 0, format: null, locale: undefined, reducedMotion: 'instant', appear: false };

/**
 * Mount a text effect into `target` (its contents are replaced).
 * Options: effect | name, value, duration, stagger, delay, format, locale,
 * reducedMotion ('instant' | 'ignore'), appear (animate the first value), plus
 * effect-specific options (e.g. `chars` for scramble).
 */
export function createTextEffect(target, options = {}) {
  const host = typeof target === 'string' ? document.querySelector(target) : target;
  if (!host) throw new Error('[morpcons] createTextEffect(): target element not found.');
  const doc = host.ownerDocument;
  const win = doc.defaultView;
  let opts = { ...OPTION_DEFAULTS, ...options };
  let def = resolve(opts.effect ?? opts.name);
  let value = opts.value ?? '';
  let text = formatValue(value, opts);
  const tasks = new Set();
  const mq = win && win.matchMedia ? win.matchMedia('(prefers-reduced-motion: reduce)') : null;

  const make = (tag, cls, content) => {
    const n = doc.createElement(tag);
    if (cls) n.setAttribute('class', cls);
    if (content != null) n.textContent = content;
    return n;
  };
  const sr = make('span', 'mc-tfx-sr');
  const vis = make('span', 'mc-tfx-vis');
  vis.setAttribute('aria-hidden', 'true');

  const ctx = {
    host,
    vis,
    doc,
    win,
    get def() { return def; },
    get opts() { return opts; },
    duration: () => opts.duration ?? def.duration,
    stagger: () => opts.stagger ?? def.stagger,
    delay: () => opts.delay || 0,
    format: (v) => formatValue(v, opts),
    el: make,
    /** Remove everything from the visible layer. */
    clear() { vis.textContent = ''; },
    /** Web Animations wrapper: tracked, cancelled on the next change, no-op without WAAPI. */
    animate(node, keyframes, o = {}) {
      if (!node || typeof node.animate !== 'function') return null;
      const a = node.animate(keyframes, { fill: 'both', ...o, delay: (o.delay || 0) + ctx.delay() });
      tasks.add(() => a.cancel());
      return a;
    },
    /** requestAnimationFrame loop with elapsed ms; return false to stop. */
    loop(fn) {
      if (!win || !win.requestAnimationFrame) { fn(Infinity); return; }
      let id = 0;
      let t0 = null;
      const step = (t) => {
        if (t0 == null) t0 = t + ctx.delay();
        if (fn(Math.max(0, t - t0)) !== false) id = win.requestAnimationFrame(step);
      };
      id = win.requestAnimationFrame(step);
      tasks.add(() => win.cancelAnimationFrame(id));
    },
    timeout(fn, ms) {
      const id = setTimeout(fn, ms);
      tasks.add(() => clearTimeout(id));
    },
    /** Animate `node` out, then remove it (immediately when animations aren't available). */
    leave(node, keyframes, o = {}) {
      const remove = () => node.parentNode && node.parentNode.removeChild(node);
      const a = ctx.animate(node, keyframes, o);
      if (a) a.onfinish = remove;
      else remove();
      tasks.add(remove);
      return a;
    },
    /** A fading copy of the previous text on top of the new one. */
    ghost(content, keyframes, o = {}) {
      if (!content) return;
      const g = make('span', 'mc-tfx-ghost', content);
      vis.appendChild(g);
      const a = ctx.animate(g, keyframes, o);
      const remove = () => g.parentNode && g.parentNode.removeChild(g);
      if (a) a.onfinish = remove;
      else remove();
      tasks.add(remove);
    },
    color() {
      try { return win.getComputedStyle(host).color; } catch { return null; }
    },
  };

  function cancel() {
    tasks.forEach((f) => f());
    tasks.clear();
  }
  const reduced = () => opts.reducedMotion !== 'ignore' && !!(mq && mq.matches);

  function setClass() {
    const keep = (host.getAttribute('class') || '').split(/\s+/).filter((c) => c && !c.startsWith('mc-tfx'));
    host.setAttribute('class', [...keep, 'mc-tfx', `mc-tfx-${def.name}`].join(' '));
  }

  function build() {
    cancel();
    injectCSS(doc, 'mc-tfx-base', BASE_CSS);
    injectCSS(doc, `mc-tfx-css-${def.name}`, def.css);
    setClass();
    host.textContent = '';
    host.appendChild(sr);
    host.appendChild(vis);
    vis.textContent = '';
    sr.textContent = text;
    def.set(ctx, { from: '', to: text, fromValue: null, toValue: value, animate: !!opts.appear && !reduced() });
  }

  function show(next, animate) {
    cancel();
    const from = text;
    const fromValue = value;
    value = next;
    text = formatValue(next, opts);
    sr.textContent = text;
    def.set(ctx, { from, to: text, fromValue, toValue: value, animate: animate && !reduced() && from !== text });
  }

  build();

  const controller = {
    get value() { return value; },
    get text() { return text; },
    get effect() { return def; },
    set(next, { animate = true } = {}) {
      show(next, animate);
      return controller;
    },
    update(next = {}) {
      const rebuild = ('effect' in next && next.effect !== opts.effect) || ('name' in next && next.name !== opts.name);
      opts = { ...opts, ...next };
      if (rebuild) {
        def = resolve(opts.effect ?? opts.name);
        text = formatValue(value, opts);
        build();
      } else if ('value' in next) {
        show(next.value, true);
      } else if ('format' in next || 'locale' in next) {
        show(value, false);
      }
      return controller;
    },
    destroy() { cancel(); },
  };
  return controller;
}
