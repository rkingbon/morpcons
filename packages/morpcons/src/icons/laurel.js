/** @mc-source  Laurel: idle ↔ awarded — the two short sprigs grow up and curve around the center, adding leaves, and a star pops in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, polygon, polar } from '../shapes.js';

const mir = ([x, y, k]) => (k === undefined ? [24 - x, y] : [24 - x, y, k]);
const STEM = [[10.6, 20], [7, 17.8], [4.8, 13.8], [4.5, 9.3], [6.2, 5.2]];
// a pointed leaf from base b to tip t
const leafPts = (b, t, w = 1.5) => {
  const l = Math.hypot(t[0] - b[0], t[1] - b[1]);
  const nx = -(t[1] - b[1]) / l, ny = (t[0] - b[0]) / l;
  const m = [(b[0] + t[0]) / 2, (b[1] + t[1]) / 2];
  return [[b[0], b[1], 0], [m[0] + nx * w, m[1] + ny * w], [t[0], t[1], 0], [m[0] - nx * w, m[1] - ny * w]];
};
const LEAVES = [[[7.4, 18.2], [3.3, 18.4]], [[5, 14.2], [2.4, 11]], [[4.6, 9.4], [3.2, 5.4]]];
const pair = (b, t, s = 1) => {
  const tt = [b[0] + (t[0] - b[0]) * s, b[1] + (t[1] - b[1]) * s];
  const pts = leafPts(b, tt, 1.5 * s);
  return `${blob(pts)} ${blob(pts.map(mir))}`;
};
const stems = `${blob(STEM, { closed: false })} ${blob(STEM.map(mir), { closed: false })}`;
const star = polygon(...Array.from({ length: 10 }, (_, i) => polar(12, 11.6, i % 2 ? 1.5 : 3.4, -90 + i * 36)));
const leaf = (i, idle) => ({ d: pair(...LEAVES[i], idle ? 1 : 0.15), opacity: idle ? 1 : 0, awarded: { d: pair(...LEAVES[i]), opacity: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'laurel',
  title: 'Laurel',
  category: 'community',
  tier: 'paid',
  tags: ['laurel', 'award', 'winner', 'honor', 'featured', 'prize'],
  states: ['idle', 'awarded'],
  duration: 900,
  parts: {
    stems: { d: stems, draw: 0.62, awarded: { draw: 1 } },
    l1: leaf(0, true),
    l2: leaf(1, true),
    l3: leaf(2, false),
    star: { d: star, origin: [12, 11.6], fill: 1, opacity: 0, scale: 0.3, awarded: { opacity: 1, scale: 1 } },
  },
  transitions: {
    'idle>awarded': {
      stems: { span: 0.6, ease: 'out' },
      l2: { delay: 0.2, span: 0.45, ease: 'outBack' },
      l3: { delay: 0.4, span: 0.45, ease: 'outBack' },
      star: { delay: 0.55, span: 0.45, ease: 'outBack' },
    },
    'awarded>idle': { star: { span: 0.4, ease: 'in' }, l3: { span: 0.45 }, l2: { delay: 0.15, span: 0.45 }, stems: { delay: 0.2, span: 0.7 } },
  },
}));
