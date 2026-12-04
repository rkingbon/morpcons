/** @mc-source  Sprinkler: off ↔ on — an impact sprinkler on its riser; three water arcs spray from the nozzle while the arm sweeps gently. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line, polar, rect } from '../shapes.js';

const P = [12, 14]; // nozzle pivot
const T = [14.5, 11.5]; // nozzle tip
const jets = [-80, -50, -20].map((a) => ({
  d: blob([polar(T[0], T[1], 3.4, a), polar(T[0], T[1], 5.6, a - 3), polar(T[0], T[1], 7.6, a + 6)], { closed: false }),
}));

const parts = {
  ground: { d: line(4, 20, 20, 20) },
  riser: { d: line(12, 20, 12, 15) },
  head: { d: rect(10, 13, 4, 2, 1) },
  arm: { d: line(12, 14, 14.5, 11.5), origin: P },
};
jets.forEach((j, i) => {
  parts[`j${i}`] = { d: j.d, origin: P, draw: 0, on: { draw: 1 } };
});

export default registerMorpCon(defineMorpCon({
  name: 'sprinkler',
  title: 'Sprinkler',
  category: 'outdoors',
  tier: 'paid',
  tags: ['sprinkler', 'lawn', 'irrigation', 'water', 'yard'],
  states: ['off', 'on'],
  duration: 560,
  parts,
  loops: {
    on: (t) => {
      const r = 8 * Math.sin(t / 380);
      const out = { arm: { rotate: r } };
      jets.forEach((_, i) => { out[`j${i}`] = { rotate: r }; });
      return out;
    },
  },
  transitions: {
    'off>on': {
      arm: { span: 0.4, wiggle: 0.4 },
      j0: { delay: 0.2, span: 0.5, ease: 'out' }, j1: { delay: 0.32, span: 0.5, ease: 'out' }, j2: { delay: 0.44, span: 0.5, ease: 'out' },
    },
    'on>off': {
      j2: { span: 0.4, ease: 'in' }, j1: { delay: 0.1, span: 0.4, ease: 'in' }, j0: { delay: 0.2, span: 0.4, ease: 'in' },
    },
  },
}));
