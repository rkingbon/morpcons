/**
 * MotiveGrids core runtime.
 *
 * `createScene(target, options)` mounts a scene definition into a container and
 * returns a controller with play / pause / replay / seek / update / destroy.
 * Everything else in the package (custom element, React, Vue) wraps this.
 */

export const VERSION = '0.1.0';

const SVG_NS = 'http://www.w3.org/2000/svg';
const COLOR_PROPS = new Set(['fill', 'stroke', 'stop-color', 'color', 'flood-color']);

/** Color tokens every scene draws with. Override any of them via `colors` or CSS `--mg-*`. */
export const COLOR_TOKENS = [
  'bg', 'surface', 'surface-2', 'ink', 'muted', 'line',
  'accent', 'accent-2', 'positive', 'warning', 'danger',
];

export const THEMES = {
  light: {
    bg: '#F6F5F1', surface: '#FFFFFF', 'surface-2': '#EEECE6', ink: '#16171A', muted: '#6A6E75', line: '#DCD9D0',
    accent: '#2F62F5', 'accent-2': '#F2643A', positive: '#16A36A', warning: '#D99A00', danger: '#E0464C',
  },
  dark: {
    bg: '#111214', surface: '#1A1C1F', 'surface-2': '#24272B', ink: '#F1F1EE', muted: '#9A9EA6', line: '#30343A',
    accent: '#7196FF', 'accent-2': '#FF8A63', positive: '#3DD68C', warning: '#FFC53D', danger: '#FF6B70',
  },
};

const camelToKebab = (s) => s.replace(/[A-Z0-9]/g, (m) => '-' + m.toLowerCase()).replace(/^-/, '');
const tokenName = (key) => camelToKebab(String(key)).replace(/^-+/, '');

let styleInjected = false;
function themeBlock(theme) {
  return COLOR_TOKENS.map((t) => `--mgx-${t}: var(--mg-${t}, ${THEMES[theme][t]});`).join(' ');
}
function injectStyles(doc) {
  if (styleInjected || !doc || doc.getElementById('motivegrids-styles')) {
    styleInjected = true;
    return;
  }
  const soft = ['accent', 'accent-2', 'positive', 'warning', 'danger']
    .map((t) => `--mgx-${t}-soft: color-mix(in srgb, var(--mgx-${t}) 16%, var(--mgx-surface));`)
    .join(' ');
  const css = `
.mg-scene { position: relative; display: block; width: var(--mg-width, 100%); max-width: 100%; overflow: hidden;
  border-radius: var(--mg-radius, 14px); background: var(--mgx-bg); color: var(--mgx-ink); ${soft}
  font-family: var(--mg-font, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif); }
.mg-scene[data-mg-theme="light"] { ${themeBlock('light')} }
.mg-scene[data-mg-theme="dark"] { ${themeBlock('dark')} }
.mg-scene[data-mg-theme="auto"] { ${themeBlock('light')} }
@media (prefers-color-scheme: dark) { .mg-scene[data-mg-theme="auto"] { ${themeBlock('dark')} } }
.mg-scene > svg { display: block; width: 100%; height: auto; }
.mg-scene text { font-family: inherit; }
.mg-scene .mg-mono { font-family: var(--mg-font-mono, ui-monospace, "SF Mono", Menlo, Consolas, monospace); }
motive-scene { display: block; }
`;
  const style = doc.createElement('style');
  style.id = 'motivegrids-styles';
  style.textContent = css;
  doc.head.appendChild(style);
  styleInjected = true;
}

/* ------------------------------------------------------------------ */
/* Scene definitions & registry                                        */
/* ------------------------------------------------------------------ */

const registry = new Map();
const registerListeners = new Set();

/** @internal Notified after registerScene() so waiting <motive-scene> elements can mount. */
export function onRegister(fn) {
  registerListeners.add(fn);
  return () => registerListeners.delete(fn);
}

/**
 * Validate and freeze a scene definition.
 * @template T
 * @param {T} def
 * @returns {Readonly<T>}
 */
export function defineScene(def) {
  for (const key of ['id', 'title', 'duration', 'viewBox', 'build']) {
    if (def[key] == null) throw new Error(`[motivegrids] Scene definition is missing "${key}".`);
  }
  return Object.freeze({
    tier: 'free',
    tags: [],
    fields: [],
    labels: {},
    staticTime: def.duration,
    loopDelay: 900,
    ...def,
  });
}

/** Register scene definitions so they can be referenced by id (e.g. `<motive-scene scene="pond-health">`). */
export function registerScene(...defs) {
  for (const def of defs.flat()) {
    if (!def || !def.id) throw new Error('[motivegrids] registerScene() expects scene definitions.');
    registry.set(def.id, def);
  }
  registerListeners.forEach((fn) => fn());
}

export const getScene = (id) => registry.get(id);
export const listScenes = () => [...registry.values()];

/** Merge user data over a scene's field defaults. */
export function resolveData(def, data = {}) {
  const out = {};
  for (const f of def.fields || []) out[f.key] = f.default;
  for (const [k, v] of Object.entries(data || {})) if (v !== undefined) out[k] = v;
  for (const f of def.fields || []) {
    if (f.type === 'number') {
      let n = Number(out[f.key]);
      if (!Number.isFinite(n)) n = f.default;
      if (f.min != null) n = Math.max(f.min, n);
      if (f.max != null) n = Math.min(f.max, n);
      out[f.key] = n;
    } else if (f.type === 'select' && f.options && !f.options.some((o) => (o.value ?? o) === out[f.key])) {
      out[f.key] = f.default;
    }
  }
  return out;
}

export const resolveLabels = (def, labels = {}) => ({ ...(def.labels || {}), ...(labels || {}) });

function resolveDef(scene) {
  if (scene && typeof scene === 'object') return scene;
  const def = registry.get(scene);
  if (!def) {
    throw new Error(
      `[motivegrids] Unknown scene "${scene}". Import its module and call registerScene(), or pass the definition object.`,
    );
  }
  return def;
}

/* ------------------------------------------------------------------ */
/* SVG builder                                                         */
/* ------------------------------------------------------------------ */

let uidCounter = 0;

function applyAttrs(node, attrs) {
  for (const key in attrs) {
    const v = attrs[key];
    if (v == null || v === false) continue;
    if (key === 'text') node.textContent = String(v);
    else if (key === 'style' && typeof v === 'object') Object.assign(node.style, v);
    else if (COLOR_PROPS.has(key)) {
      const s = String(v);
      node.style.setProperty(key, s.startsWith('@') ? `var(--mgx-${s.slice(1)})` : s);
    } else node.setAttribute(key, String(v));
  }
  return node;
}

function createBuilder(svg, defs, root, w, h) {
  const doc = svg.ownerDocument;
  return {
    w,
    h,
    root,
    defs,
    /** Create an SVG element. Color props accept `@token` (e.g. `fill: '@accent'`). */
    el(tag, attrs = {}, parent = root) {
      const node = doc.createElementNS(SVG_NS, tag);
      applyAttrs(node, attrs);
      parent.appendChild(node);
      return node;
    },
    /** Update attributes on an existing node. */
    set(node, attrs) {
      return applyAttrs(node, attrs);
    },
    /** `var(--mgx-token)` for use in gradients or computed styles. */
    color: (token) => `var(--mgx-${token})`,
    /** Unique id for gradients / clip paths so several scenes can share a page. */
    uid: (name) => `mg-${name}-${++uidCounter}`,
  };
}

/* ------------------------------------------------------------------ */
/* Controller                                                          */
/* ------------------------------------------------------------------ */

const DEFAULTS = {
  theme: 'light',
  colors: null,
  size: null,
  autoplay: true,
  loop: true,
  speed: 1,
  reducedMotion: 'static',
  pauseWhenHidden: true,
  title: null,
};

/**
 * Mount a scene.
 * @param {Element|string} target container element or selector
 * @param {object} options see docs: scene, data, labels, theme, colors, size, autoplay, loop, speed …
 */
export function createScene(target, options = {}) {
  const host = typeof target === 'string' ? document.querySelector(target) : target;
  if (!host) throw new Error('[motivegrids] createScene(): target element not found.');
  const doc = host.ownerDocument;
  injectStyles(doc);

  let opts = { ...DEFAULTS, ...options };
  let def = resolveDef(opts.scene);
  let instance = null;
  let time = 0;
  let playing = false;
  let holding = 0;
  let iteration = 0;
  let raf = 0;
  let last = 0;
  let visible = true;
  let destroyed = false;
  const listeners = new Map();

  const wrap = doc.createElement('div');
  wrap.className = 'mg-scene';
  host.appendChild(wrap);

  const win = doc.defaultView;
  const mq = win && win.matchMedia ? win.matchMedia('(prefers-reduced-motion: reduce)') : null;
  const reduced = () => opts.reducedMotion !== 'ignore' && !!(mq && mq.matches);

  function emit(name, detail = {}) {
    const payload = { scene: def.id, time, iteration, ...detail };
    (listeners.get(name) || []).forEach((fn) => fn(payload));
    const handler = opts['on' + name[0].toUpperCase() + name.slice(1)];
    if (typeof handler === 'function') handler(payload);
    host.dispatchEvent(new CustomEvent('mg-' + name, { detail: payload, bubbles: true }));
  }

  function applyPresentation() {
    wrap.dataset.mgTheme = ['light', 'dark', 'auto'].includes(opts.theme) ? opts.theme : 'light';
    wrap.dataset.mgScene = def.id;
    for (const t of COLOR_TOKENS) wrap.style.removeProperty('--mg-' + t);
    if (opts.colors) {
      for (const [k, v] of Object.entries(opts.colors)) if (v) wrap.style.setProperty('--mg-' + tokenName(k), v);
    }
    const size = opts.size;
    if (size == null || size === '') wrap.style.removeProperty('--mg-width');
    else wrap.style.setProperty('--mg-width', typeof size === 'number' ? size + 'px' : String(size));
  }

  function build() {
    if (instance && instance.destroy) instance.destroy();
    wrap.textContent = '';
    const [w, h] = def.viewBox;
    const svg = doc.createElementNS(SVG_NS, 'svg');
    const id = `mg-a11y-${++uidCounter}`;
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    svg.setAttribute('role', 'img');
    svg.setAttribute('focusable', 'false');
    svg.setAttribute('aria-labelledby', `${id}-t ${id}-d`);
    const data = resolveData(def, opts.data);
    const labels = resolveLabels(def, opts.labels);
    const title = doc.createElementNS(SVG_NS, 'title');
    title.id = `${id}-t`;
    title.textContent = opts.title || def.title;
    const desc = doc.createElementNS(SVG_NS, 'desc');
    desc.id = `${id}-d`;
    desc.textContent = typeof def.describe === 'function' ? def.describe(data, labels) : def.summary || '';
    const defs = doc.createElementNS(SVG_NS, 'defs');
    const root = doc.createElementNS(SVG_NS, 'g');
    svg.append(title, desc, defs, root);
    wrap.appendChild(svg);
    const api = createBuilder(svg, defs, root, w, h);
    instance = def.build({ ...api, data, labels, theme: opts.theme }) || {};
    render();
  }

  function render() {
    if (instance && instance.render) instance.render(Math.max(0, Math.min(time, def.duration)));
  }

  function schedule() {
    if (!raf && playing && visible && !destroyed) raf = win.requestAnimationFrame(tick);
  }

  function stopFrame() {
    if (raf) win.cancelAnimationFrame(raf);
    raf = 0;
    last = 0;
  }

  function tick(ts) {
    raf = 0;
    if (!playing || destroyed) return;
    const dt = last ? Math.min(ts - last, 100) * opts.speed : 0;
    last = ts;
    if (holding > 0) {
      holding -= dt;
      if (holding <= 0) {
        holding = 0;
        time = 0;
        iteration += 1;
        emit('loop');
      }
    } else {
      time += dt;
      if (time >= def.duration) {
        time = def.duration;
        render();
        emit('complete');
        if (opts.loop) holding = def.loopDelay;
        else {
          playing = false;
          last = 0;
          return;
        }
      }
    }
    render();
    schedule();
  }

  const controller = {
    get element() {
      return wrap;
    },
    get scene() {
      return def;
    },
    get state() {
      return { playing, time, duration: def.duration, iteration, reducedMotion: reduced() };
    },
    play() {
      if (destroyed) return controller;
      if (time >= def.duration && holding <= 0) time = 0;
      if (!playing) {
        playing = true;
        emit('play');
      }
      schedule();
      return controller;
    },
    pause() {
      if (playing) {
        playing = false;
        stopFrame();
        emit('pause');
      }
      return controller;
    },
    replay() {
      time = 0;
      holding = 0;
      stopFrame();
      render();
      playing = false;
      return controller.play();
    },
    /** Jump to a time in ms (clamped to the scene duration). */
    seek(ms) {
      time = Math.max(0, Math.min(Number(ms) || 0, def.duration));
      holding = 0;
      render();
      return controller;
    },
    /** Show the scene's meaningful static frame. */
    showStatic() {
      controller.pause();
      return controller.seek(def.staticTime);
    },
    /** Update any option. Changing scene, data or labels rebuilds the SVG at the current time. */
    update(next = {}) {
      const prevDef = def;
      opts = { ...opts, ...next };
      if ('scene' in next) def = resolveDef(opts.scene);
      applyPresentation();
      if (def !== prevDef || 'data' in next || 'labels' in next || 'title' in next) {
        if (def !== prevDef) time = Math.min(time, def.duration);
        build();
      }
      return controller;
    },
    on(name, fn) {
      if (!listeners.has(name)) listeners.set(name, new Set());
      listeners.get(name).add(fn);
      return () => listeners.get(name).delete(fn);
    },
    destroy() {
      destroyed = true;
      stopFrame();
      if (io) io.disconnect();
      if (mq && mq.removeEventListener) mq.removeEventListener('change', onReducedChange);
      if (instance && instance.destroy) instance.destroy();
      wrap.remove();
      listeners.clear();
    },
  };

  function onReducedChange() {
    if (reduced()) controller.showStatic();
  }
  if (mq && mq.addEventListener) mq.addEventListener('change', onReducedChange);

  let io = null;
  if (opts.pauseWhenHidden && win && 'IntersectionObserver' in win) {
    io = new win.IntersectionObserver((entries) => {
      visible = entries[entries.length - 1].isIntersecting;
      if (visible) schedule();
      else stopFrame();
    });
    io.observe(wrap);
  }

  applyPresentation();
  const autoplay = opts.autoplay && !reduced();
  time = autoplay ? 0 : def.staticTime;
  build();
  emit('ready');
  if (autoplay) controller.play();
  return controller;
}
