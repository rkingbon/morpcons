/** @mc-source  Calibrate: idle ↔ calibrating — a dot traces a figure-eight around the small needle. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob, circle, ellipsePts, polygon } from '../shapes.js';

// Lemniscate of Bernoulli, stretched taller so the loops read at 24px.
const A = 8, SY = 1.9;
const eight = (t) => {
  const s = Math.sin(t), c = Math.cos(t), k = 1 + s * s;
  return [12 + (A * c) / k, 12 + (SY * A * s * c) / k];
};
const N = 16;
const ring = ellipsePts(12, 12, 9, 9, N);
const loopPts = align(Array.from({ length: N }, (_, i) => eight((i / N) * Math.PI * 2)), ring);
const needle = polygon([12, 8.8], [13.1, 12], [12, 15.2], [10.9, 12]);
const north = polygon([12, 8.8], [13.1, 12], [10.9, 12]);
const START = eight(0);

export default registerMorpCon(defineMorpCon({
  name: 'calibrate',
  title: 'Calibrate',
  category: 'maps',
  tier: 'paid',
  tags: ['calibrate', 'compass', 'sensor', 'accuracy', 'phone'],
  states: ['idle', 'calibrating'],
  duration: 600,
  parts: {
    gap: { role: 'mask', d: needle, fill: 1, maskWidth: 1.4, opacity: 0, calibrating: { opacity: 1 } },
    track: { d: blob(ring), mask: 'gap', calibrating: { d: blob(loopPts) } },
    needle: { d: needle },
    north: { d: north, fill: 1 },
    dot: { d: circle(START[0], START[1], 1.3), origin: START, fill: 1, scale: 0, opacity: 0, calibrating: { scale: 1, opacity: 1 } },
  },
  transitions: {
    'idle>calibrating': { track: { span: 0.7, ease: 'inOut' }, gap: { span: 0.4 }, dot: { delay: 0.6, span: 0.4, ease: 'outBack' } },
    'calibrating>idle': { dot: { span: 0.3 }, track: { delay: 0.2, span: 0.8, ease: 'outBack' }, gap: { delay: 0.5, span: 0.5 } },
  },
  loops: {
    calibrating: (t) => {
      const [x, y] = eight((t / 2600) * Math.PI * 2);
      const w = Math.sin((t / 2600) * Math.PI * 2);
      return { dot: { x: x - START[0], y: y - START[1] }, needle: { rotate: 12 * w }, north: { rotate: 12 * w } };
    },
  },
}));
