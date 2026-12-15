/** @mc-source  Water Slide: idle ↔ sliding — a drop rides down the curving chute from the ladder top and splashes into the pool. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

// Chute curve (cubic) — the drop rides 1.6 above it.
const B = [[7, 5], [15, 5], [10, 17], [19, 18]];
const at = (s) => {
  const u = 1 - s;
  const w = [u * u * u, 3 * u * u * s, 3 * u * s * s, s * s * s];
  return [0, 1].map((k) => B.reduce((a, p, i) => a + p[k] * w[i], 0));
};
const PERIOD = 1500;

export default registerMorpCon(defineMorpCon({
  name: 'water-slide',
  title: 'Water Slide',
  category: 'trips',
  tier: 'paid',
  tags: ['water', 'slide', 'park', 'fun', 'summer'],
  states: ['idle', 'sliding'],
  duration: 560,
  parts: {
    railL: { d: line(4, 5, 4, 21.5) },
    railR: { d: line(7, 5, 7, 21.5) },
    rungs: { d: 'M 4 9.5 L 7 9.5 M 4 14 L 7 14 M 4 18.5 L 7 18.5' },
    chute: { d: `M ${B[0].join(' ')} C ${B.slice(1).map((p) => p.join(' ')).join(' ')}` },
    water: { d: 'M 12 21 C 13.5 20 15 22 16.5 21 C 18 20 19.5 22 21 21' },
    drop: { d: circle(7.5, 3.4, 1.1), fill: 1 },
    splash: { d: 'M 17.5 19.5 L 16.6 17.6 M 20.5 19.5 L 21.4 17.6', draw: 0, sliding: { draw: 1 } },
  },
  loops: {
    sliding: (t) => {
      const p = (t % PERIOD) / PERIOD;
      const s = Math.min(1, p / 0.75);
      const [x, y] = at(s * s);
      return {
        drop: { x: x - B[0][0], y: y - B[0][1], opacity: p < 0.75 ? 1 : 0 },
        splash: { opacity: p > 0.72 ? 1 : 0.15, scale: 1 },
      };
    },
  },
  transitions: {
    'idle>sliding': { splash: { delay: 0.4, span: 0.6, ease: 'out' } },
    'sliding>idle': { splash: { span: 0.4 }, drop: { span: 0.8, ease: 'outBack' } },
  },
}));
