/**
 * MorpCons loaders: looping SVG animations driven by a per-frame function.
 *
 * A loader is a set of named parts (SVG paths). `frame(p)` receives the phase
 * p ∈ [0, 1) of the current cycle and returns values per part:
 *   d, opacity, draw (0–1 visible stroke length), offset (0–1 dash start along
 *   the path, wraps), rotate (deg), scale, x, y, fill (0–1).
 * Anything not returned keeps the part's static value.
 */

const NS = 'http://www.w3.org/2000/svg';
const ATTRS = ['opacity', 'draw', 'offset', 'rotate', 'scale', 'x', 'y', 'fill'];
const DEFAULTS = { opacity: 1, draw: 1, offset: 0, rotate: 0, scale: 1, x: 0, y: 0, fill: 0 };
const PART_KEYS = new Set(['d', 'origin', ...ATTRS]);
const r3 = (v) => Math.round(v * 1000) / 1000;

const registry = new Map();
const listeners = new Set();

/* ------------------------------------------------------------------ */
/* Definitions                                                         */
/* ------------------------------------------------------------------ */

export function defineLoader(def) {
  for (const key of ['name', 'parts', 'frame']) {
    if (def[key] == null) throw new Error(`[morpcons] Loader definition is missing "${key}".`);
  }
  if (typeof def.frame !== 'function') throw new Error(`[morpcons] Loader "${def.name}": "frame" must be a function (p) => values.`);
  const names = Object.keys(def.parts);
  if (!names.length) throw new Error(`[morpcons] Loader "${def.name}" has no parts.`);
  for (const [n, part] of Object.entries(def.parts)) {
    for (const k of Object.keys(part)) {
      if (!PART_KEYS.has(k)) throw new Error(`[morpcons] Loader "${def.name}" part "${n}": unknown key "${k}".`);
    }
    if (typeof part.d !== 'string') throw new Error(`[morpcons] Loader "${def.name}" part "${n}" has no path "d".`);
  }
  // Sample the frame function so mistakes surface at definition time, not mid-animation.
  for (let i = 0; i < 8; i++) {
    const out = def.frame(i / 8) || {};
    for (const [n, v] of Object.entries(out)) {
      if (!def.parts[n]) throw new Error(`[morpcons] Loader "${def.name}": frame() returned unknown part "${n}".`);
      for (const [k, val] of Object.entries(v || {})) {
        if (k !== 'd' && !ATTRS.includes(k)) throw new Error(`[morpcons] Loader "${def.name}" part "${n}": frame() returned unknown key "${k}".`);
        if (k === 'd' ? /NaN|undefined|Infinity/.test(String(val)) : !Number.isFinite(val)) {
          throw new Error(`[morpcons] Loader "${def.name}" part "${n}": frame(${i / 8}) returned an invalid "${k}" (${val}).`);
        }
      }
    }
  }
  const duration = def.duration ?? 1000;
  if (!(duration > 0)) throw new Error(`[morpcons] Loader "${def.name}": duration must be a positive number of ms.`);
  return Object.freeze({
    tier: 'free',
    category: 'spinners',
    tags: [],
    still: 0.3,
    ...def,
    duration,
    kind: 'loader',
    title: def.title || def.name,
  });
}

export function registerLoader(...defs) {
  for (const def of defs.flat()) {
    if (!def || def.kind !== 'loader') throw new Error('[morpcons] registerLoader() expects loaders created with defineLoader().');
    registry.set(def.name, def);
  }
  listeners.forEach((fn) => fn());
  return defs.length === 1 ? defs[0] : defs;
}

export const getLoader = (name) => registry.get(name);
export const listLoaders = () => [...registry.values()];

/** @internal */
export function onLoaderRegister(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function resolve(loaderOrName) {
  if (loaderOrName && typeof loaderOrName === 'object') return loaderOrName;
  const def = registry.get(loaderOrName);
  if (!def) throw new Error(`[morpcons] Unknown loader "${loaderOrName}". Import it first: import 'morpcons/loaders/${loaderOrName}';`);
  return def;
}

/* ------------------------------------------------------------------ */
/* Rendering                                                           */
/* ------------------------------------------------------------------ */

function valuesAt(def, p) {
  const out = def.frame(((p % 1) + 1) % 1) || {};
  const vals = {};
  for (const [n, part] of Object.entries(def.parts)) {
    const v = { ...DEFAULTS, d: part.d };
    for (const a of ATTRS) if (part[a] != null) v[a] = part[a];
    Object.assign(v, out[n] || {});
    vals[n] = v;
  }
  return vals;
}

function partAttributes(part, v) {
  const [ox, oy] = part.origin || [12, 12];
  const out = { d: v.d };
  const t = [];
  if (v.x || v.y) t.push(`translate(${r3(v.x)} ${r3(v.y)})`);
  if (v.rotate || v.scale !== 1) {
    t.push(`translate(${ox} ${oy})`);
    if (v.rotate) t.push(`rotate(${r3(v.rotate % 360)})`);
    if (v.scale !== 1) t.push(`scale(${r3(Math.max(0, v.scale))})`);
    t.push(`translate(${-ox} ${-oy})`);
  }
  out.transform = t.length ? t.join(' ') : null;
  const draw = Math.max(0, Math.min(1, v.draw));
  if (draw < 0.999 || v.offset) {
    out.pathLength = 1;
    out['stroke-dasharray'] = `${r3(draw)} ${r3(Math.max(0.001, 1 - draw))}`;
    out['stroke-dashoffset'] = v.offset ? r3(-(((v.offset % 1) + 1) % 1)) : null;
  } else {
    out.pathLength = null;
    out['stroke-dasharray'] = null;
    out['stroke-dashoffset'] = null;
  }
  const opacity = Math.max(0, Math.min(1, v.opacity));
  out.opacity = r3(opacity);
  out.visibility = draw <= 0.002 || opacity <= 0.002 ? 'hidden' : null;
  const fill = Math.max(0, Math.min(1, v.fill));
  out.fill = fill > 0.001 ? 'currentColor' : null;
  out['fill-opacity'] = fill > 0.001 ? r3(fill) : null;
  return out;
}

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const attrString = (o) =>
  Object.entries(o)
    .filter(([, v]) => v != null)
    .map(([k, v]) => ` ${k}="${esc(v)}"`)
    .join('');

function svgAttributes(opts) {
  return {
    xmlns: NS,
    viewBox: '0 0 24 24',
    width: opts.size,
    height: opts.size,
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': opts.strokeWidth,
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    overflow: 'visible',
    focusable: 'false',
    ...(opts.title ? { role: 'img' } : { 'aria-hidden': 'true' }),
  };
}

/** Static SVG markup of a loader at phase `progress` (default: its `still` frame). */
export function loaderSVG(loaderOrName, options = {}) {
  const def = resolve(loaderOrName);
  const opts = { size: 24, strokeWidth: 2, ...options };
  const vals = valuesAt(def, opts.progress ?? def.still);
  const body = Object.entries(def.parts)
    .map(([n, part]) => `<path${attrString(partAttributes(part, vals[n]))}/>`)
    .join('');
  const style = opts.color ? ` style="color:${esc(opts.color)}"` : '';
  const title = opts.title ? `<title>${esc(opts.title)}</title>` : '';
  return `<svg${attrString(svgAttributes(opts))}${style} data-loader="${esc(def.name)}">${title}${body}</svg>`;
}

/* ------------------------------------------------------------------ */
/* Live loader                                                         */
/* ------------------------------------------------------------------ */

const OPTION_DEFAULTS = { size: 24, strokeWidth: 2, color: null, speed: 1, paused: false, title: null, reducedMotion: 'slow' };

/**
 * Mount a looping loader into `target` (its contents are replaced).
 * reducedMotion: 'slow' (default, runs at 30% speed), 'static' (still frame), 'ignore'.
 */
export function createLoader(target, options = {}) {
  const host = typeof target === 'string' ? document.querySelector(target) : target;
  if (!host) throw new Error('[morpcons] createLoader(): target element not found.');
  const doc = host.ownerDocument;
  const win = doc.defaultView;
  let opts = { ...OPTION_DEFAULTS, ...options };
  let def = resolve(opts.loader ?? opts.name);
  let svg = null;
  let nodes = [];
  let raf = 0;
  let phase = def.still;
  let last = 0;
  let visible = true;
  let io = null;

  const mq = win && win.matchMedia ? win.matchMedia('(prefers-reduced-motion: reduce)') : null;
  const motion = () => (opts.reducedMotion !== 'ignore' && mq && mq.matches ? opts.reducedMotion : 'full');
  const now = () => (win && win.performance ? win.performance.now() : Date.now());

  function el(tag, attrs, parent) {
    const n = doc.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) if (v != null) n.setAttribute(k, String(v));
    if (parent) parent.appendChild(n);
    return n;
  }

  function build() {
    host.textContent = '';
    svg = el('svg', svgAttributes(opts));
    svg.setAttribute('data-loader', def.name);
    if (opts.color) svg.style.color = opts.color;
    if (opts.title) el('title', {}, svg).textContent = opts.title;
    nodes = Object.entries(def.parts).map(([name, part]) => ({ name, part, node: el('path', {}, svg) }));
    host.appendChild(svg);
    paint();
  }

  function paint() {
    const vals = valuesAt(def, phase);
    for (const { name, part, node } of nodes) {
      for (const [k, v] of Object.entries(partAttributes(part, vals[name]))) {
        if (v == null) node.removeAttribute(k);
        else node.setAttribute(k, String(v));
      }
    }
  }

  function tick() {
    raf = 0;
    const t = now();
    const m = motion();
    const rate = m === 'slow' ? 0.3 : 1;
    phase = (phase + ((t - last) * opts.speed * rate) / def.duration) % 1;
    last = t;
    paint();
    schedule();
  }

  function shouldRun() {
    return !opts.paused && visible && motion() !== 'static' && win && win.requestAnimationFrame;
  }

  function schedule() {
    if (raf || !shouldRun()) return;
    raf = win.requestAnimationFrame(tick);
  }

  function stop() {
    if (raf) win.cancelAnimationFrame(raf);
    raf = 0;
  }

  function restart() {
    stop();
    if (motion() === 'static') phase = def.still;
    last = now();
    paint();
    schedule();
  }

  const onMotionChange = () => restart();
  mq && mq.addEventListener && mq.addEventListener('change', onMotionChange);
  if (win && typeof win.IntersectionObserver === 'function') {
    io = new win.IntersectionObserver((entries) => {
      visible = entries.some((e) => e.isIntersecting);
      if (visible) restart();
      else stop();
    });
    io.observe(host);
  }

  build();
  restart();

  const controller = {
    get loader() { return def; },
    get element() { return svg; },
    get playing() { return !!raf; },
    play() { opts.paused = false; restart(); return controller; },
    pause() { opts.paused = true; stop(); return controller; },
    update(next = {}) {
      const rebuild = ['loader', 'name', 'size', 'strokeWidth', 'color', 'title'].some((k) => k in next && next[k] !== opts[k]);
      opts = { ...opts, ...next };
      if ('loader' in next || 'name' in next) { def = resolve(opts.loader ?? opts.name); phase = def.still; }
      if (rebuild) build();
      restart();
      return controller;
    },
    destroy() {
      stop();
      io && io.disconnect();
      mq && mq.removeEventListener && mq.removeEventListener('change', onMotionChange);
    },
  };
  return controller;
}
