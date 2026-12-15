/** @mc-source  Cell Tower: idle → transmitting — a second, wider pair of arcs opens out and the arcs ripple outward. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line, poly } from '../shapes.js';

const C = [12, 6.5];
const arcs = {
  iL: [4, 150, 210], iR: [4, -30, 30],
  oL: [8, 150, 210], oR: [8, -30, 30],
};
const parts = {
  tower: { d: poly([7.5, 21], [12, 9.5], [16.5, 21]) },
  brace: { d: line(9.6, 16.5, 14.4, 16.5) },
  tip: { d: circle(C[0], C[1], 1), fill: 1, origin: C },
};
for (const [k, [r, a0, a1]] of Object.entries(arcs)) {
  const outer = k.startsWith('o');
  parts[k] = { d: arc(C[0], C[1], r, a0, a1), origin: C, ...(outer ? { draw: 0, opacity: 0, transmitting: { draw: 1, opacity: 1 } } : {}) };
}

export default registerMorpCon(defineMorpCon({
  name: 'cell-tower',
  title: 'Cell Tower',
  category: 'networks',
  tier: 'paid',
  tags: ['cell tower', 'cellular', 'antenna', 'mast', 'carrier', 'coverage'],
  states: ['idle', 'transmitting'],
  duration: 520,
  parts,
  loops: {
    transmitting: (t) => {
      const wave = (i) => 0.4 + 0.6 * Math.pow(Math.max(0, Math.cos(2 * Math.PI * (t / 1300 - i * 0.25))), 2);
      return { iL: { opacity: wave(0) }, iR: { opacity: wave(0) }, oL: { opacity: wave(1) }, oR: { opacity: wave(1) } };
    },
  },
  transitions: {
    'idle>transmitting': {
      tip: { span: 0.4, pop: 0.4 },
      iL: { delay: 0.1, span: 0.4, pop: 0.1 },
      iR: { delay: 0.1, span: 0.4, pop: 0.1 },
      oL: { delay: 0.35, span: 0.55, ease: 'out' },
      oR: { delay: 0.35, span: 0.55, ease: 'out' },
    },
    'transmitting>idle': { oL: { span: 0.5 }, oR: { span: 0.5 } },
  },
}));
