/** @mc-source  Octagon: idle ↔ stop — the eight-sided outline pulses once and a short bar draws across its middle like a stop sign. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polar, polygon } from '../shapes.js';

const V = Array.from({ length: 8 }, (_, i) => polar(12, 12, 10, -112.5 + i * 45));

export default registerMorpCon(defineMorpCon({
  name: 'octagon',
  title: 'Octagon',
  category: 'geometry',
  tier: 'paid',
  tags: ['octagon', 'stop sign', 'eight sides', 'halt', 'shape'],
  states: ['idle', 'stop'],
  duration: 560,
  parts: {
    sign: { d: polygon(...V), origin: [12, 12] },
    bar: { d: line(7.5, 12, 16.5, 12), draw: 0, stop: { draw: 1 } },
  },
  timing: {
    sign: { span: 0.6, pop: 0.08 },
    bar: { delay: 0.3, span: 0.7, ease: 'out' },
  },
  transitions: {
    'stop>idle': { bar: { delay: 0, span: 0.5 } },
  },
}));
