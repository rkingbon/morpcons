/** @mc-source  Pull to Refresh: idle → pulling → refreshing — the down arrow stretches as it is pulled, then curls into a spinning refresh loop. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arcHead, line, poly } from '../shapes.js';

const f = (n) => String(Math.round(n * 1000) / 1000);
const rad = (d) => (d * Math.PI) / 180;

// Two cubic segments along a straight line (same structure as `curl`).
function straight(x0, y0, x1, y1) {
  const P = (t) => `${f(x0 + (x1 - x0) * t)} ${f(y0 + (y1 - y0) * t)}`;
  return `M ${P(0)} C ${P(1 / 6)} ${P(2 / 6)} ${P(0.5)} C ${P(4 / 6)} ${P(5 / 6)} ${P(1)}`;
}

// Two cubic segments along a clockwise circular arc from a0 to a1 (degrees).
function curl(cx, cy, r, a0, a1) {
  const seg = (s, e) => {
    const k = (4 / 3) * Math.tan(rad(e - s) / 4) * r;
    const [x0, y0] = [cx + r * Math.cos(rad(s)), cy + r * Math.sin(rad(s))];
    const [x1, y1] = [cx + r * Math.cos(rad(e)), cy + r * Math.sin(rad(e))];
    const c1 = [x0 - k * Math.sin(rad(s)), y0 + k * Math.cos(rad(s))];
    const c2 = [x1 + k * Math.sin(rad(e)), y1 - k * Math.cos(rad(e))];
    return { start: `${f(x0)} ${f(y0)}`, c: `C ${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(x1)} ${f(y1)}` };
  };
  const m = (a0 + a1) / 2;
  const s1 = seg(a0, m);
  const s2 = seg(m, a1);
  return `M ${s1.start} ${s1.c} ${s2.c}`;
}

const A0 = -20;
const A1 = 255;

export default registerMorpCon(defineMorpCon({
  name: 'pull-refresh',
  title: 'Pull to Refresh',
  category: 'cursors',
  tier: 'paid',
  tags: ['pull to refresh', 'refresh', 'pull down', 'mobile', 'update', 'gesture'],
  states: ['idle', 'pulling', 'refreshing'],
  duration: 520,
  parts: {
    edge: { d: line(6, 3, 18, 3), pulling: { d: line(7, 3, 17, 3) }, refreshing: { d: line(12, 3, 12, 3), opacity: 0 } },
    stem: {
      d: straight(12, 7, 12, 15),
      origin: [12, 12],
      pulling: { d: straight(12, 7, 12, 20) },
      refreshing: { d: curl(12, 12, 8, A0, A1) },
    },
    head: {
      d: poly([8, 11.5], [12, 15.5], [16, 11.5]),
      origin: [12, 12],
      pulling: { d: poly([8.5, 16.5], [12, 20], [15.5, 16.5]) },
      refreshing: { d: arcHead(12, 12, 8, A1, 4) },
    },
  },
  transitions: {
    'idle>pulling': { stem: { ease: 'out' }, head: { ease: 'outBack' }, edge: { ease: 'out' } },
    'pulling>refreshing': {
      edge: { span: 0.4 },
      stem: { span: 0.9, ease: 'inOut' },
      head: { span: 0.9, ease: 'inOut' },
    },
    'refreshing>idle': {
      stem: { ease: 'inOut' },
      head: { ease: 'inOut' },
      edge: { delay: 0.4, span: 0.6, ease: 'out' },
    },
  },
  loops: {
    refreshing: (t) => ({ stem: { rotate: t * 0.36 }, head: { rotate: t * 0.36 } }),
  },
}));
