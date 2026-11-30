/**
 * Client logic for <Customizer />. Settings are remembered per browser
 * (a convenience only; the page works without storage).
 */
export type Custom = { color: string | null; stroke: number; size: number; nonScaling: boolean; speed: number };

export const customizerDefaults: Readonly<Custom> = {
  color: null,
  stroke: 1.5,
  size: 24,
  nonScaling: false,
  speed: 1,
};

const round = (n: number) => Math.round(n * 1000) / 1000;

/** Stroke width in 24-grid units. With non-scaling stroke, the pixel width stays `stroke` at any size. */
export const effectiveStroke = (c: Custom) => (c.nonScaling ? round((c.stroke * 24) / c.size) : c.stroke);

/** Extra props for code snippets, only where they differ from the defaults. */
export function snippetProps(c: Custom, lang: 'react' | 'vue' | 'html', withSpeed = false): string {
  const sw = effectiveStroke(c);
  const out: string[] = [];
  if (c.size !== 24) out.push(lang === 'react' ? `size={${c.size}}` : lang === 'vue' ? `:size="${c.size}"` : `size="${c.size}"`);
  if (sw !== 2) out.push(lang === 'react' ? `strokeWidth={${sw}}` : lang === 'vue' ? `:stroke-width="${sw}"` : `stroke-width="${sw}"`);
  if (c.color) out.push(`color="${c.color}"`);
  if (withSpeed && c.speed !== 1) out.push(lang === 'react' ? `speed={${c.speed}}` : lang === 'vue' ? `:speed="${c.speed}"` : `speed="${c.speed}"`);
  return out.length ? ' ' + out.join(' ') : '';
}

const HEX = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i;
const normHex = (v: string) => {
  let h = v.trim().replace(/^#/, '').toLowerCase();
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  return `#${h}`;
};

export function initCustomizer(root: HTMLElement, onChange: (c: Custom) => void) {
  const storageKey = root.dataset.storageKey!;
  let state: Custom = { ...customizerDefaults };
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || 'null');
    if (saved && typeof saved === 'object') state = { ...customizerDefaults, ...saved };
  } catch {}

  const toggle = root.querySelector<HTMLButtonElement>('[data-cz-toggle]')!;
  const panel = root.querySelector<HTMLElement>('.cz-panel')!;
  const colorInput = root.querySelector<HTMLInputElement>('[data-cz-color]')!;
  const hex = root.querySelector<HTMLInputElement>('[data-cz-hex]')!;
  const ns = root.querySelector<HTMLButtonElement>('[data-cz-ns]');
  const ranges = [...root.querySelectorAll<HTMLInputElement>('[data-cz-range]')];
  const outs = Object.fromEntries([...root.querySelectorAll<HTMLOutputElement>('[data-cz-out]')].map((o) => [o.dataset.czOut!, o]));

  const fill = (r: HTMLInputElement) => {
    const p = ((Number(r.value) - Number(r.min)) / (Number(r.max) - Number(r.min))) * 100;
    r.style.setProperty('--p', `${p}%`);
  };

  function render() {
    root.style.setProperty('--cz-color', state.color ?? 'var(--ink)');
    if (document.activeElement !== hex) hex.value = state.color ?? '';
    if (state.color) colorInput.value = state.color;
    ns?.setAttribute('aria-checked', String(state.nonScaling));
    for (const r of ranges) {
      const key = r.dataset.czRange as 'stroke' | 'size' | 'speed';
      r.value = String(state[key]);
      fill(r);
    }
    if (outs.stroke) outs.stroke.textContent = `${state.stroke}px`;
    if (outs.size) outs.size.textContent = `${state.size}px`;
    if (outs.speed) outs.speed.textContent = `${state.speed}×`;
  }

  let queued = false;
  function commit() {
    render();
    try { localStorage.setItem(storageKey, JSON.stringify(state)); } catch {}
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      onChange({ ...state });
    });
  }

  for (const r of ranges) {
    r.addEventListener('input', () => {
      const key = r.dataset.czRange as 'stroke' | 'size' | 'speed';
      state = { ...state, [key]: Number(r.value) };
      commit();
    });
  }
  colorInput.addEventListener('input', () => {
    state = { ...state, color: colorInput.value.toLowerCase() };
    commit();
  });
  hex.addEventListener('input', () => {
    const v = hex.value.trim();
    if (!v) { state = { ...state, color: null }; commit(); return; }
    if (HEX.test(v)) { state = { ...state, color: normHex(v) }; commit(); }
  });
  hex.addEventListener('blur', () => { hex.value = state.color ?? ''; });
  ns?.addEventListener('click', () => {
    state = { ...state, nonScaling: !state.nonScaling };
    commit();
  });
  root.querySelector('[data-cz-reset]')!.addEventListener('click', () => {
    state = { ...customizerDefaults };
    commit();
  });

  const open = (on: boolean) => {
    panel.hidden = !on;
    toggle.setAttribute('aria-expanded', String(on));
  };
  toggle.addEventListener('click', () => open(!!panel.hidden));
  document.addEventListener('click', (e) => { if (!panel.hidden && !root.contains(e.target as Node)) open(false); });
  root.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !panel.hidden) {
      e.stopPropagation();
      open(false);
      toggle.focus();
    }
  });

  render();
  return { get: () => ({ ...state }) };
}
