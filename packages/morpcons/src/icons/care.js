/** @mc-source  Care: idle ↔ caring — two open hands rise and close slightly around the heart, which fills. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, polygon } from '../shapes.js';

const heart = (cx, cy, s) => blob([[0, 4.2, 0], [-3.6, 0.9], [-4.4, -1.8], [-2.4, -3.8], [0, -2.2, 0], [2.4, -3.8], [4.4, -1.8], [3.6, 0.9]].map(([x, y, k]) => (k === undefined ? [cx + x * s, cy + y * s] : [cx + x * s, cy + y * s, k])));
// each hand is a tapered palm slab from fingertips (a) to wrist (b); mirrored for the right hand
const slab = ([ax, ay], [bx, by], wa, wb, side) => {
  const l = Math.hypot(bx - ax, by - ay);
  const nx = -(by - ay) / l, ny = (bx - ax) / l;
  const pts = [[ax + nx * wa, ay + ny * wa], [bx + nx * wb, by + ny * wb], [bx - nx * wb, by - ny * wb], [ax - nx * wa, ay - ny * wa]];
  return polygon(...pts.map(([x, y]) => [side < 0 ? x : 24 - x, y]));
};
const open = [[3, 13.5], [10, 19.5], 0.8, 1.8];
const cup = [[4, 9.5], [9, 19], 0.8, 1.8];
const hand = (g, side) => slab(g[0], g[1], g[2], g[3], side);

export default registerMorpCon(defineMorpCon({
  name: 'care',
  title: 'Care',
  category: 'health',
  tier: 'paid',
  tags: ['care', 'hands', 'support', 'charity', 'kindness'],
  states: ['idle', 'caring'],
  duration: 600,
  parts: {
    heart: { d: heart(12, 8, 0.9), origin: [12, 10], fill: 0, caring: { d: heart(12, 10.5, 0.92), fill: 1 } },
    left: { d: hand(open, -1), caring: { d: hand(cup, -1) } },
    right: { d: hand(open, 1), caring: { d: hand(cup, 1) } },
  },
  loops: {
    caring: (t) => {
      const p = (t % 1300) / 1300;
      return { heart: { scale: 1 + 0.08 * Math.max(0, Math.sin(p * Math.PI * 2)) ** 2 } };
    },
  },
  transitions: {
    'idle>caring': {
      left: { span: 0.8, ease: 'outBack' }, right: { span: 0.8, ease: 'outBack' },
      heart: { delay: 0.2, span: 0.8, ease: 'outBack' },
    },
    'caring>idle': { heart: { span: 0.6, ease: 'inOut' }, left: { delay: 0.15, span: 0.85, ease: 'inOut' }, right: { delay: 0.15, span: 0.85, ease: 'inOut' } },
  },
}));
