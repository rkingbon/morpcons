/** @mc-source  Traffic Flow: clear → slow → jammed — the lane dashes grow into cars and close up bumper to bumper. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

// three lane markers: [y, length, half-width] per state
const car = (y, h, w) => rect(12 - w, y, w * 2, h, Math.min(w, 0.75));
const lanes = {
  clear: [[3, 2.5, 0.001], [9.5, 2.5, 0.001], [16, 2.5, 0.001]],
  slow: [[5.5, 3, 0.8], [10.5, 3, 0.8], [15.5, 3, 0.8]],
  jammed: [[5.5, 1.5, 1.6], [10.25, 1.5, 2.1], [15, 1.5, 2.6]],
};
const cars = {};
for (let i = 0; i < 3; i++) {
  const [c, s, j] = [lanes.clear[i], lanes.slow[i], lanes.jammed[i]];
  cars[`c${i}`] = {
    d: car(...c),
    slow: { d: car(...s) },
    jammed: { d: car(...j), fill: 1 },
  };
}

export default registerMorpCon(defineMorpCon({
  name: 'traffic-flow',
  title: 'Traffic Flow',
  category: 'maps',
  tier: 'paid',
  tags: ['traffic', 'congestion', 'jam', 'road', 'commute'],
  states: ['clear', 'slow', 'jammed'],
  duration: 520,
  parts: {
    edgeL: { d: line(4, 21, 7, 3) },
    edgeR: { d: line(20, 21, 17, 3) },
    ...cars,
  },
  transitions: {
    'clear>slow': { c0: { span: 0.8 }, c1: { delay: 0.1, span: 0.8 }, c2: { delay: 0.2, span: 0.8 } },
    'slow>jammed': { c0: { span: 0.8 }, c1: { delay: 0.1, span: 0.8 }, c2: { delay: 0.2, span: 0.8, shake: 0.3 } },
    'jammed>clear': { c2: { span: 0.8 }, c1: { delay: 0.1, span: 0.8 }, c0: { delay: 0.2, span: 0.8 } },
  },
}));
