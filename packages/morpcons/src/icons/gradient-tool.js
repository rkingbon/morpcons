/** @mc-source  Gradient Tool: linear ↔ radial — the straight gradient bar sweeps around into a ring while its stops become the centre and inner ring. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle } from '../shapes.js';

// The bar is a closed 8-point blob folded flat onto a line (out and back), so it can open into a circle.
const N = 8;
const bar = Array.from({ length: N }, (_, i) => {
  const k = i <= N / 2 ? i / (N / 2) : (N - i) / (N / 2);
  return [8.5 + 7 * k, 12];
});
const ring = Array.from({ length: N }, (_, i) => {
  const a = Math.PI + (i * 2 * Math.PI) / N;
  return [12 + 9 * Math.cos(a), 12 + 9 * Math.sin(a)];
});

export default registerMorpCon(defineMorpCon({
  name: 'gradient-tool',
  title: 'Gradient Tool',
  category: 'creative',
  tier: 'paid',
  tags: ['gradient', 'fill', 'color', 'blend', 'design'],
  states: ['linear', 'radial'],
  duration: 620,
  parts: {
    bar: { d: blob(bar), radial: { d: blob(ring) } },
    start: { d: circle(5, 12, 2), fill: 1, radial: { d: circle(12, 12, 1.5) } },
    end: { d: circle(19, 12, 2), radial: { d: circle(12, 12, 5) } },
  },
  timing: {
    bar: { ease: 'inOut' },
    start: { delay: 0.1, span: 0.8, ease: 'inOut' },
    end: { delay: 0.2, span: 0.8, ease: 'outBack' },
  },
}));
