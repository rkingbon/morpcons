/** @mc-source  Boarding Pass: pending ↔ boarding — the plane on the pass noses up and slides forward, the gate field flips to a new value and the stub punch fills. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

// Top-view plane pointing right, built from three strokes that move together.
const p = { origin: [9, 10], boarding: { x: 1, y: -0.5, rotate: -18 } };

export default registerMorpCon(defineMorpCon({
  name: 'boarding-pass',
  title: 'Boarding Pass',
  category: 'trips',
  tier: 'free',
  tags: ['boarding', 'pass', 'flight', 'ticket', 'gate'],
  states: ['pending', 'boarding'],
  duration: 600,
  parts: {
    card: { d: rect(2.5, 4.5, 19, 15, 2) },
    perf: { d: 'M 16 4.5 L 16 6.5 M 16 11 L 16 13 M 16 17.5 L 16 19.5' },
    body: { d: line(5, 10, 13, 10), ...p },
    wing: { d: poly([8, 6.5], [10.5, 10], [8, 13.5]), ...p },
    tail: { d: poly([5, 8], [6.2, 10], [5, 12]), ...p },
    // The gate field folds flat and reopens shorter, like a split-flap digit.
    gate: { d: line(5.5, 16.5, 12, 16.5), origin: [8.75, 16.5], boarding: { d: line(5.5, 16.5, 9.5, 16.5) } },
    stub: { d: circle(18.75, 12, 1.4), origin: [18.75, 12], boarding: { fill: 1 } },
  },
  transitions: {
    'pending>boarding': {
      body: { span: 0.75, ease: 'outBack' }, wing: { span: 0.75, ease: 'outBack' }, tail: { span: 0.75, ease: 'outBack' },
      gate: { delay: 0.2, span: 0.5, ease: 'inOut' },
      stub: { delay: 0.6, span: 0.4, pop: 0.35, ease: 'out' },
    },
    'boarding>pending': {
      stub: { span: 0.35 },
      body: { delay: 0.1, span: 0.8 }, wing: { delay: 0.1, span: 0.8 }, tail: { delay: 0.1, span: 0.8 },
      gate: { delay: 0.3, span: 0.5 },
    },
  },
}));
