/** @mc-source  Hard Hat: idle ↔ safety — the lamp on the front of the helmet switches on and glows with pulsing rays. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar } from '../shapes.js';

const dome = 'M 4 17 C 4 11 7.5 7.5 12 7.5 C 16.5 7.5 20 11 20 17';
const L = [12, 12];
const ray = (deg) => {
  const a = polar(L[0], L[1], 6.5, deg);
  const b = polar(L[0], L[1], 8.8, deg);
  return { d: line(...a, ...a), opacity: 0, safety: { d: line(...a, ...b), opacity: 1 } };
};

export default registerMorpCon(defineMorpCon({
  name: 'hard-hat',
  title: 'Hard Hat',
  category: 'workshop',
  tier: 'paid',
  tags: ['hard', 'hat', 'helmet', 'safety', 'construction'],
  states: ['idle', 'safety'],
  duration: 480,
  parts: {
    dome: { d: dome },
    brim: { d: line(2.5, 17, 21.5, 17) },
    lamp: { d: circle(12, 12, 1.8), origin: L, safety: { fill: 1 } },
    rA: ray(-90),
    rB: ray(-135),
    rC: ray(-45),
  },
  loops: {
    safety: (t) => {
      const o = 0.65 + 0.35 * Math.sin(t / 260);
      return { rA: { opacity: o }, rB: { opacity: o }, rC: { opacity: o } };
    },
  },
  transitions: {
    'idle>safety': {
      lamp: { span: 0.4, pop: 0.3 },
      rA: { delay: 0.3, span: 0.6, ease: 'out' },
      rB: { delay: 0.35, span: 0.6, ease: 'out' },
      rC: { delay: 0.4, span: 0.6, ease: 'out' },
    },
    'safety>idle': { rA: { span: 0.4 }, rB: { span: 0.4 }, rC: { span: 0.4 }, lamp: { delay: 0.3, span: 0.5 } },
  },
}));
