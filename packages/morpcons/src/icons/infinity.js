/** @mc-source  Infinity: idle ↔ looping — the figure-eight dims and a bright highlight traces endlessly around its loop. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle } from '../shapes.js';

const A = 8.5;
const lem = (t) => {
  const s = Math.sin(t);
  const k = 1 + s * s;
  return [(A * Math.cos(t)) / k, (A * s * Math.cos(t) * 1.15) / k];
};
const PTS = Array.from({ length: 16 }, (_, i) => {
  const [x, y] = lem((i / 16) * Math.PI * 2);
  return [12 + x, 12 + y];
});

export default registerMorpCon(defineMorpCon({
  name: 'infinity',
  title: 'Infinity',
  category: 'math',
  tier: 'free',
  tags: ['infinity', 'unlimited', 'endless', 'loop', 'forever'],
  states: ['idle', 'looping'],
  duration: 480,
  parts: {
    loop: { d: blob(PTS), looping: { opacity: 0.45 } },
    spark: { d: circle(12, 12, 1.3), fill: 1, opacity: 0, scale: 0.3, origin: [12, 12], looping: { opacity: 1, scale: 1 } },
  },
  loops: {
    // start at the crossing (t = π/2) so the highlight eases in from its rest spot
    looping: (ms) => {
      const [x, y] = lem(Math.PI / 2 + ms * 0.0035);
      return { spark: { x, y } };
    },
  },
  timing: {
    loop: { span: 0.7, ease: 'inOut' },
    spark: { span: 0.7, ease: 'outBack' },
  },
}));
