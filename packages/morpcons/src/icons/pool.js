/** @mc-source  Pool: calm ↔ splash — the waterline swells into waves and splash drops leap up beside the ladder. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

// A waterline with four humps; amplitude a.
const wave = (y, a) => {
  let d = `M 2.5 ${y}`;
  for (let i = 0; i < 4; i++) {
    const x = 2.5 + i * 4.75;
    d += ` C ${x + 1.6} ${y - a} ${x + 3.15} ${y + a} ${x + 4.75} ${y}`;
  }
  return d;
};
const drop = (x, y, x2, y2) => ({ d: circle(x, y, 0.4), fill: 1, opacity: 0, origin: [x, y], splash: { d: circle(x2, y2, 0.7), opacity: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'pool',
  title: 'Pool',
  category: 'trips',
  tier: 'paid',
  tags: ['pool', 'swimming', 'resort', 'water'],
  states: ['calm', 'splash'],
  duration: 560,
  parts: {
    railA: { d: 'M 8 16 L 8 5.5 C 8 4 7 3 5.5 3' },
    railB: { d: 'M 15 16 L 15 5.5 C 15 4 14 3 12.5 3' },
    rung1: { d: line(8, 8, 15, 8) },
    rung2: { d: line(8, 12, 15, 12) },
    water: { d: wave(19.5, 0.4), splash: { d: wave(19.5, 1.6) } },
    d1: drop(19, 16.5, 19, 12.5),
    d2: drop(20.5, 16.5, 21, 9.5),
  },
  loops: {
    splash: (t) => ({ water: { x: 0.4 * Math.sin(t / 180) } }),
  },
  transitions: {
    'calm>splash': { water: { span: 0.6, ease: 'outBack' }, d1: { delay: 0.2, span: 0.6, ease: 'out' }, d2: { delay: 0.3, span: 0.7, ease: 'out' } },
    'splash>calm': { d1: { span: 0.4, ease: 'in' }, d2: { span: 0.45, ease: 'in' }, water: { delay: 0.2, span: 0.8 } },
  },
}));
