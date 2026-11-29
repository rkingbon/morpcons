/** Mount live scene previews for every [data-mg-scene] element on the page. */
import { createScene } from 'motivegrids';
import { scenes } from 'motivegrids/scenes';

export const defs = new Map<string, any>((scenes as any[]).map((s) => [s.id, s]));
export type Ctrl = ReturnType<typeof createScene>;

/** The site's effective theme (header toggle, else OS preference). */
export function siteTheme(): 'light' | 'dark' {
  const t = document.documentElement.dataset.theme;
  if (t === 'light' || t === 'dark') return t;
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

// Previews marked data-mg-theme="auto" follow the site theme, including the header toggle.
const followers = new Set<Ctrl>();
document.addEventListener('mg-site-theme', () => followers.forEach((c) => c.update({ theme: siteTheme() })));

export function mount(el: HTMLElement, extra: Record<string, unknown> = {}): Ctrl | null {
  const def = defs.get(el.dataset.mgScene || '');
  if (!def) return null;
  el.querySelector('.slot-fallback')?.remove();
  let data: Record<string, unknown> | undefined;
  try {
    data = el.dataset.mgData ? JSON.parse(el.dataset.mgData) : undefined;
  } catch {
    data = undefined;
  }
  const ctrl = createScene(el, {
    scene: def,
    theme: !el.dataset.mgTheme || el.dataset.mgTheme === 'auto' ? siteTheme() : (el.dataset.mgTheme as 'light' | 'dark'),
    data,
    autoplay: el.dataset.mgAutoplay !== 'false',
    loop: el.dataset.mgLoop !== 'false',
    ...extra,
  });
  if (!el.dataset.mgTheme || el.dataset.mgTheme === 'auto') followers.add(ctrl);
  (el as any).__mg = ctrl;
  return ctrl;
}

export function mountAll(root: ParentNode = document) {
  const out: Ctrl[] = [];
  root.querySelectorAll<HTMLElement>('[data-mg-scene]').forEach((el) => {
    if ((el as any).__mg) return;
    const c = mount(el);
    if (c) out.push(c);
  });
  return out;
}

export const ctrlOf = (el: Element | null): Ctrl | null => (el ? ((el as any).__mg ?? null) : null);
