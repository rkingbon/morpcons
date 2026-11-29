/** @mc-source  Sine: a sine wave scrolls sideways, fading out at both ends. */
import { defineLoader, registerLoader } from '../loader.js';
import { poly } from '../shapes.js';

const TAU = 2 * Math.PI;
const WAVE = 10; // wavelength
const AMP = 4;
// The line is cut into bands; the outer bands are fainter, so the ends fade out.
const BANDS = [
  [2, 3.5, 0.12],
  [3.5, 5, 0.3],
  [5, 6.5, 0.6],
  [6.5, 17.5, 1],
  [17.5, 19, 0.6],
  [19, 20.5, 0.3],
  [20.5, 22, 0.12],
];

function wave(x0, x1, p) {
  const pts = [];
  const steps = Math.max(2, Math.round((x1 - x0) / 0.5));
  for (let k = 0; k <= steps; k++) {
    const x = x0 + ((x1 - x0) * k) / steps;
    pts.push([x, 12 + AMP * Math.sin(TAU * (x / WAVE - p))]);
  }
  return poly(...pts);
}

export default registerLoader(defineLoader({
  name: 'sine',
  title: 'Sine wave',
  category: 'pulse',
  tier: 'paid',
  tags: ['sine', 'wave', 'oscillate', 'signal', 'audio', 'frequency', 'flow'],
  duration: 1400,
  still: 0.1,
  parts: Object.fromEntries(BANDS.map(([x0, x1, o], i) => [`s${i}`, { d: wave(x0, x1, 0), opacity: o }])),
  frame(p) {
    const out = {};
    BANDS.forEach(([x0, x1], i) => {
      out[`s${i}`] = { d: wave(x0, x1, p) };
    });
    return out;
  },
}));
