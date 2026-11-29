/**
 * MorpCons core — icons that morph between states.
 *
 * An icon is a set of named parts (SVG paths). Every part has a value for each
 * state: a path `d` plus opacity / draw / rotate / scale / x / y / fill. Paths
 * of one part share the same command structure in every state, so switching
 * state interpolates numbers instead of swapping shapes.
 */

export const VERSION = '0.3.0';

const NS = 'http://www.w3.org/2000/svg';
const NUM = /-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi;
const ATTRS = ['opacity', 'draw', 'rotate', 'scale', 'x', 'y', 'fill'];
const ATTR_DEFAULTS = { opacity: 1, draw: 1, rotate: 0, scale: 1, x: 0, y: 0, fill: 0 };
const PART_KEYS = new Set(['d', 'origin', 'mask', 'role', 'maskWidth', ...ATTRS]);

/* ------------------------------------------------------------------ */
/* Easing                                                              */
/* ------------------------------------------------------------------ */

export const easings = {
  linear: (p) => p,
  in: (p) => p * p * p,
  out: (p) => 1 - Math.pow(1 - p, 3),
  inOut: (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2),
  outBack: (p) => {
    const c = 1.6;
    return 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2);
  },
  spring: (p) => (p === 0 || p === 1 ? p : 1 - Math.cos(p * Math.PI * 2.2) * Math.exp(-6 * p)),
};
const easeOf = (e) => (typeof e === 'function' ? e : easings[e] || easings.inOut);

/* ------------------------------------------------------------------ */
/* Paths                                                               */
/* ------------------------------------------------------------------ */

function parsePath(d) {
  const nums = [];
  const tpl = String(d)
    .replace(NUM, (m) => {
      nums.push(parseFloat(m));
      return ' # ';
    })
    .replace(/,/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return { tpl, nums };
}

const r3 = (v) => Math.round(v * 1000) / 1000;

function buildPath(tpl, nums) {
  let i = 0;
  return tpl.replace(/#/g, () => String(r3(nums[i++])));
}

/* ------------------------------------------------------------------ */
/* Definitions & registry                                              */
/* ------------------------------------------------------------------ */

const registry = new Map();
const registerListeners = new Set();

/**
 * Validate and compile an icon definition. Throws a descriptive error when a
 * part's path changes command structure between states (it couldn't morph).
 */
export function defineMorpCon(def) {
  for (const key of ['name', 'states', 'parts']) {
    if (def[key] == null) throw new Error(`[morpcons] Icon definition is missing "${key}".`);
  }
  if (!Array.isArray(def.states) || def.states.length < 2) {
    throw new Error(`[morpcons] "${def.name}" needs at least two states.`);
  }
  const compiled = [];
  for (const [partName, part] of Object.entries(def.parts)) {
    const base = {};
    for (const a of ATTRS) if (part[a] != null) base[a] = part[a];
    for (const key of Object.keys(part)) {
      if (!PART_KEYS.has(key) && !def.states.includes(key)) {
        throw new Error(`[morpcons] "${def.name}" part "${partName}": unknown key or state "${key}".`);
      }
    }
    let lastD = part.d;
    let firstTpl = null;
    const states = {};
    for (const s of def.states) {
      const o = part[s] || {};
      const d = o.d ?? lastD;
      if (d == null) throw new Error(`[morpcons] "${def.name}" part "${partName}" has no path "d".`);
      lastD = d;
      const { tpl, nums } = parsePath(d);
      if (firstTpl == null) firstTpl = tpl;
      else if (tpl !== firstTpl) {
        throw new Error(
          `[morpcons] "${def.name}" part "${partName}": the path in state "${s}" has a different structure ` +
            `than in "${def.states[0]}". Paths must use the same commands and number of values in every state.`,
        );
      }
      const attrs = { ...ATTR_DEFAULTS, ...base };
      for (const a of ATTRS) if (o[a] != null) attrs[a] = o[a];
      states[s] = { nums, attrs };
    }
    compiled.push({
      name: partName,
      tpl: firstTpl,
      origin: part.origin || [12, 12],
      role: part.role === 'mask' ? 'mask' : 'shape',
      mask: part.mask || null,
      maskWidth: part.maskWidth ?? 1,
      states,
    });
  }
  // Timing: every part's delay + span must fit in the transition, or it never lands on its target.
  const checkTiming = (where, map) => {
    for (const [partName, tm] of Object.entries(map || {})) {
      if (partName === 'duration') continue;
      if (!compiled.some((p) => p.name === partName)) {
        throw new Error(`[morpcons] "${def.name}" ${where}: timing for unknown part "${partName}".`);
      }
      const end = (tm.delay ?? 0) + (tm.span ?? 1);
      if (end > 1.0001) {
        throw new Error(
          `[morpcons] "${def.name}" ${where}: part "${partName}" has delay + span = ${Math.round(end * 1000) / 1000}. ` +
            'It must be 1 or less, or the part never reaches its target.',
        );
      }
    }
  };
  checkTiming('timing', def.timing);
  for (const [key, map] of Object.entries(def.transitions || {})) {
    const [a, b] = key.split('>');
    if (!def.states.includes(a) || !def.states.includes(b)) {
      throw new Error(`[morpcons] "${def.name}" transitions: "${key}" must be "<state>><state>" using states ${def.states.join(', ')}.`);
    }
    checkTiming(`transition "${key}"`, map);
  }
  for (const p of compiled) {
    if (p.mask && !compiled.some((m) => m.name === p.mask && m.role === 'mask')) {
      throw new Error(`[morpcons] "${def.name}" part "${p.name}" uses mask "${p.mask}", which isn't a mask part.`);
    }
  }
  return Object.freeze({
    tier: 'free',
    category: 'general',
    tags: [],
    duration: 450,
    ...def,
    title: def.title || def.name,
    cycle: def.cycle || def.states,
    _parts: compiled,
  });
}

/** Register icons so they can be used by name (`<morp-con name="copy">`, `<MorpCon name="copy">`). */
export function registerMorpCon(...defs) {
  for (const def of defs.flat()) {
    if (!def || !def._parts) throw new Error('[morpcons] registerMorpCon() expects icons created with defineMorpCon().');
    registry.set(def.name, def);
  }
  registerListeners.forEach((fn) => fn());
  return defs.length === 1 ? defs[0] : defs;
}

export const getMorpCon = (name) => registry.get(name);
export const listMorpCons = () => [...registry.values()];

/** @internal */
export function onRegister(fn) {
  registerListeners.add(fn);
  return () => registerListeners.delete(fn);
}

function resolveIcon(iconOrName) {
  if (iconOrName && typeof iconOrName === 'object') return iconOrName;
  const def = registry.get(iconOrName);
  if (!def) {
    throw new Error(
      `[morpcons] Unknown icon "${iconOrName}". Import it first: import 'morpcons/icons/${iconOrName}';`,
    );
  }
  return def;
}

/* ------------------------------------------------------------------ */
/* Rendering helpers (shared by DOM and string output)                 */
/* ------------------------------------------------------------------ */

function snapshot(part, state) {
  const s = part.states[state];
  return { nums: s.nums.slice(), attrs: { ...s.attrs } };
}

/** SVG attributes for one part with the given values. */
function partAttributes(part, v, strokeWidth, maskIds) {
  const a = v.attrs;
  const [ox, oy] = part.origin;
  const out = { d: buildPath(part.tpl, v.nums) };
  out.opacity = r3(Math.max(0, Math.min(1, a.opacity)));
  const t = [];
  if (a.x || a.y) t.push(`translate(${r3(a.x)} ${r3(a.y)})`);
  if (a.rotate || a.scale !== 1) {
    t.push(`translate(${ox} ${oy})`);
    if (a.rotate) t.push(`rotate(${r3(a.rotate)})`);
    if (a.scale !== 1) t.push(`scale(${r3(Math.max(0, a.scale))})`);
    t.push(`translate(${-ox} ${-oy})`);
  }
  out.transform = t.length ? t.join(' ') : null;
  const draw = Math.max(0, Math.min(1, a.draw));
  if (draw < 0.999) {
    out.pathLength = 1;
    out['stroke-dasharray'] = `${r3(draw)} 2`;
  } else {
    out.pathLength = null;
    out['stroke-dasharray'] = null;
  }
  // A zero-length dash still paints a round cap dot — hide it.
  out.visibility = draw <= 0.002 || a.opacity <= 0.002 ? 'hidden' : null;
  const fill = Math.max(0, Math.min(1, a.fill));
  out['fill-opacity'] = fill > 0.001 ? r3(fill) : null;
  out.fill = fill > 0.001 ? (part.role === 'mask' ? '#000' : 'currentColor') : null;
  if (part.role === 'mask') {
    out.stroke = '#000';
    out['stroke-width'] = r3(strokeWidth * part.maskWidth);
  }
  out.mask = part.mask && maskIds ? `url(#${maskIds[part.mask]})` : null;
  return out;
}

let uid = 0;

function svgAttributes(opts, labelled) {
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
    ...(labelled ? { role: 'img' } : { 'aria-hidden': 'true' }),
  };
}

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const attrString = (o) =>
  Object.entries(o)
    .filter(([, v]) => v != null)
    .map(([k, v]) => ` ${k}="${esc(v)}"`)
    .join('');

/**
 * Static SVG markup for an icon in one state — for SSR, static sites and
 * the first paint before JavaScript loads.
 */
export function toSVG(iconOrName, options = {}) {
  const def = resolveIcon(iconOrName);
  const opts = { size: 24, strokeWidth: 2, ...options };
  const state = def.states.includes(opts.state) ? opts.state : def.states[0];
  const id = `mc${++uid}`;
  const maskIds = {};
  let defs = '';
  for (const p of def._parts.filter((p) => p.role === 'mask')) {
    maskIds[p.name] = `${id}-${p.name}`;
    const a = partAttributes(p, snapshot(p, state), opts.strokeWidth);
    defs += `<mask id="${maskIds[p.name]}" maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36"><rect x="-6" y="-6" width="36" height="36" fill="#fff" stroke="none"/><path${attrString(a)}/></mask>`;
  }
  const body = def._parts
    .filter((p) => p.role !== 'mask')
    .map((p) => `<path${attrString(partAttributes(p, snapshot(p, state), opts.strokeWidth, maskIds))}/>`)
    .join('');
  const style = opts.color ? ` style="color:${esc(opts.color)}"` : '';
  const title = opts.title ? `<title>${esc(opts.title)}</title>` : '';
  return `<svg${attrString(svgAttributes(opts, !!opts.title))}${style} data-state="${esc(state)}">${title}${defs ? `<defs>${defs}</defs>` : ''}${body}</svg>`;
}

/* ------------------------------------------------------------------ */
/* Live icon                                                           */
/* ------------------------------------------------------------------ */

const OPTION_DEFAULTS = {
  size: 24,
  strokeWidth: 2,
  color: null,
  duration: null,
  trigger: 'none',
  reducedMotion: 'instant',
  title: null,
  revert: null,
};

/**
 * Mount a live icon into `target` (its contents are replaced).
 * @returns controller with setState / next / update / destroy and `state`.
 */
export function createMorpCon(target, options = {}) {
  const host = typeof target === 'string' ? document.querySelector(target) : target;
  if (!host) throw new Error('[morpcons] createMorpCon(): target element not found.');
  const doc = host.ownerDocument;
  const win = doc.defaultView;

  let opts = { ...OPTION_DEFAULTS, ...options };
  let def = resolveIcon(opts.icon ?? opts.name);
  let state = def.states.includes(opts.state) ? opts.state : def.states[0];
  let svg = null;
  let nodes = [];
  let maskIds = {};
  let current = {};
  let anim = null;
  let raf = 0;
  let loopStart = 0;
  let revertTimer = 0;
  const listeners = new Set();

  const mq = win && win.matchMedia ? win.matchMedia('(prefers-reduced-motion: reduce)') : null;
  const reduced = () => opts.reducedMotion !== 'ignore' && !!(mq && mq.matches);
  const now = () => (win && win.performance ? win.performance.now() : Date.now());

  function el(tag, attrs, parent) {
    const n = doc.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) if (v != null) n.setAttribute(k, String(v));
    if (parent) parent.appendChild(n);
    return n;
  }

  function build() {
    host.textContent = '';
    svg = el('svg', svgAttributes(opts, !!opts.title));
    if (opts.color) svg.style.color = opts.color;
    if (opts.title) el('title', {}, svg).textContent = opts.title;
    const id = `mc${++uid}`;
    maskIds = {};
    nodes = [];
    current = {};
    const maskParts = def._parts.filter((p) => p.role === 'mask');
    let defsEl = null;
    if (maskParts.length) defsEl = el('defs', {}, svg);
    for (const p of maskParts) {
      maskIds[p.name] = `${id}-${p.name}`;
      const m = el('mask', { id: maskIds[p.name], maskUnits: 'userSpaceOnUse', x: -6, y: -6, width: 36, height: 36 }, defsEl);
      el('rect', { x: -6, y: -6, width: 36, height: 36, fill: '#fff', stroke: 'none' }, m);
      nodes.push({ part: p, node: el('path', {}, m) });
    }
    for (const p of def._parts.filter((p) => p.role !== 'mask')) nodes.push({ part: p, node: el('path', {}, svg) });
    for (const { part } of nodes) current[part.name] = snapshot(part, state);
    svg.setAttribute('data-state', state);
    host.appendChild(svg);
    paint();
  }

  function paint() {
    for (const { part, node } of nodes) {
      const a = partAttributes(part, current[part.name], opts.strokeWidth, maskIds);
      for (const [k, v] of Object.entries(a)) {
        if (v == null) node.removeAttribute(k);
        else node.setAttribute(k, String(v));
      }
    }
  }

  function timingFor(from, to, partName) {
    const key = `${from}>${to}`;
    return { ...((def.timing && def.timing[partName]) || {}), ...((def.transitions && def.transitions[key] && def.transitions[key][partName]) || {}) };
  }

  function durationFor(from, to) {
    const t = def.transitions && def.transitions[`${from}>${to}`];
    const base = (t && t.duration) || def.duration;
    return opts.duration != null ? opts.duration * (base / def.duration) : base;
  }

  const loopFn = () => (!reduced() && def.loops && def.loops[state]) || null;

  function frame() {
    raf = 0;
    const t = now();
    let running = false;
    let weight = 1;
    if (anim) {
      const p = Math.min(1, (t - anim.start) / anim.duration);
      weight = p;
      for (const { part } of nodes) {
        const from = anim.from[part.name];
        const to = part.states[state];
        const tm = anim.timing[part.name];
        const span = tm.span ?? 1;
        const q = Math.max(0, Math.min(1, (p - (tm.delay ?? 0)) / span));
        const e = easeOf(tm.ease || def.ease)(q);
        const nums = to.nums.map((n, i) => from.nums[i] + (n - from.nums[i]) * e);
        const attrs = {};
        for (const a of ATTRS) attrs[a] = from.attrs[a] + (to.attrs[a] - from.attrs[a]) * e;
        // transition-only accents
        const bump = Math.sin(q * Math.PI);
        if (tm.pop) attrs.scale *= 1 + tm.pop * bump;
        if (tm.flash) attrs.opacity = Math.min(1, attrs.opacity + tm.flash * bump);
        if (tm.wiggle) attrs.rotate += tm.wiggle * Math.sin(q * Math.PI * 4) * (1 - q);
        if (tm.shake) attrs.x += tm.shake * Math.sin(q * Math.PI * 5) * (1 - q);
        if (tm.hop) attrs.y -= tm.hop * bump;
        current[part.name] = { nums, attrs };
      }
      if (p < 1) running = true;
      else anim = null;
    }
    const loop = loopFn();
    if (loop) {
      const offsets = loop(t - loopStart) || {};
      for (const { part } of nodes) {
        const o = offsets[part.name];
        const c = anim ? current[part.name] : snapshot(part, state);
        if (o) {
          if (o.rotate) c.attrs.rotate += (o.rotate % 360) * weight;
          if (o.scale != null) c.attrs.scale *= 1 + (o.scale - 1) * weight;
          if (o.opacity != null) c.attrs.opacity *= 1 + (o.opacity - 1) * weight;
          if (o.x) c.attrs.x += o.x * weight;
          if (o.y) c.attrs.y += o.y * weight;
        }
        current[part.name] = c;
      }
      running = true;
    }
    paint();
    if (running) raf = win.requestAnimationFrame(frame);
  }

  function go(next, { animate = true, fromTrigger = false } = {}) {
    if (!def.states.includes(next)) {
      console.warn(`[morpcons] "${def.name}" has no state "${next}". States: ${def.states.join(', ')}.`);
      return controller;
    }
    clearTimeout(revertTimer);
    const prev = state;
    if (next === prev) return controller;
    state = next;
    svg.setAttribute('data-state', state);
    if (raf) win.cancelAnimationFrame(raf);
    raf = 0;
    loopStart = now();
    if (!animate || reduced()) {
      anim = null;
      for (const { part } of nodes) current[part.name] = snapshot(part, state);
      paint();
      if (loopFn()) raf = win.requestAnimationFrame(frame);
    } else {
      const from = {};
      const timing = {};
      for (const { part } of nodes) {
        const c = current[part.name];
        const target = part.states[state].attrs.rotate;
        // shortest way back from a looping rotation
        const delta = ((((c.attrs.rotate - target) % 360) + 540) % 360) - 180;
        from[part.name] = { nums: c.nums.slice(), attrs: { ...c.attrs, rotate: target + delta } };
        timing[part.name] = timingFor(prev, state, part.name);
      }
      anim = { from, timing, start: now(), duration: Math.max(1, durationFor(prev, state)) };
      raf = win.requestAnimationFrame(frame);
    }
    const payload = { icon: def.name, from: prev, to: state };
    listeners.forEach((fn) => fn(payload));
    if (typeof opts.onChange === 'function') opts.onChange(payload);
    host.dispatchEvent(new CustomEvent('morp-change', { detail: payload, bubbles: true }));

    const revertMs = (opts.revert && opts.revert[state]) ?? (def.revert && def.revert[state]);
    if (fromTrigger && revertMs) revertTimer = setTimeout(() => go(def.cycle[0], { fromTrigger: false }), revertMs);
    return controller;
  }

  function next(fromTrigger = false) {
    const i = def.cycle.indexOf(state);
    return go(def.cycle[(i + 1) % def.cycle.length], { fromTrigger });
  }

  // triggers
  const onClick = () => next(true);
  const onEnter = () => go(def.cycle[1], { fromTrigger: true });
  const onLeave = () => go(def.cycle[0], { fromTrigger: true });
  function bindTrigger() {
    host.removeEventListener('click', onClick);
    host.removeEventListener('pointerenter', onEnter);
    host.removeEventListener('pointerleave', onLeave);
    host.removeEventListener('focusin', onEnter);
    host.removeEventListener('focusout', onLeave);
    if (opts.trigger === 'click') host.addEventListener('click', onClick);
    if (opts.trigger === 'hover') {
      host.addEventListener('pointerenter', onEnter);
      host.addEventListener('pointerleave', onLeave);
      host.addEventListener('focusin', onEnter);
      host.addEventListener('focusout', onLeave);
    }
  }

  const controller = {
    get state() {
      return state;
    },
    get icon() {
      return def;
    },
    get element() {
      return svg;
    },
    /** Morph to a state. `{ animate: false }` jumps without animating. */
    setState(s, o) {
      return go(s, o);
    },
    /** Advance to the next state in the icon's cycle. */
    next() {
      return next(false);
    },
    /** Change options. A new icon rebuilds; a new `state` morphs. */
    update(nextOpts = {}) {
      const prevDef = def;
      opts = { ...opts, ...nextOpts };
      if ('icon' in nextOpts || 'name' in nextOpts) def = resolveIcon(opts.icon ?? opts.name);
      if (def !== prevDef || 'size' in nextOpts || 'strokeWidth' in nextOpts || 'title' in nextOpts || 'color' in nextOpts) {
        if (def !== prevDef) state = def.states.includes(opts.state) ? opts.state : def.states[0];
        if (raf) win.cancelAnimationFrame(raf);
        raf = 0;
        anim = null;
        build();
        if (loopFn()) raf = win.requestAnimationFrame(frame);
      }
      if ('trigger' in nextOpts) bindTrigger();
      if ('state' in nextOpts && nextOpts.state != null && nextOpts.state !== state) go(nextOpts.state);
      return controller;
    },
    on(name, fn) {
      if (name !== 'change') throw new Error('[morpcons] Only the "change" event is supported.');
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    destroy() {
      clearTimeout(revertTimer);
      if (raf) win.cancelAnimationFrame(raf);
      opts.trigger = 'none';
      bindTrigger();
      listeners.clear();
      host.textContent = '';
    },
  };

  build();
  bindTrigger();
  loopStart = now();
  if (loopFn()) raf = win.requestAnimationFrame(frame);
  return controller;
}
