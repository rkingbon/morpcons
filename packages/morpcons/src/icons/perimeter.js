/** @mc-source  Perimeter: idle ↔ traced — a marker runs round the edge of the faint rectangle, leaving a bold trail all the way back to the start. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, rect } from '../shapes.js';

const X = 3;
const Y = 6;
const W = 18;
const H = 12;
const EDGE = rect(X, Y, W, H, 0);

export default registerMorpCon(defineMorpCon({
  name: 'perimeter',
  title: 'Perimeter',
  category: 'geometry',
  tier: 'paid',
  tags: ['perimeter', 'boundary', 'edge', 'outline', 'trace'],
  states: ['idle', 'traced'],
  duration: 900,
  parts: {
    edge: { d: EDGE, opacity: 0.35 },
    trail: { d: EDGE, draw: 0, traced: { draw: 1 } },
    marker: { d: circle(X, Y, 1.6), origin: [X, Y], fill: 1, traced: { scale: 1.15 } },
  },
  timing: {
    trail: { span: 0.9, ease: 'inOut' },
    marker: { delay: 0.75, span: 0.25, pop: 0.35 },
  },
  transitions: {
    'traced>idle': { trail: { span: 0.5 }, marker: { delay: 0, span: 0.3 } },
  },
}));
