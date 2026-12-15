/** @mc-source  Step Over: idle → stepped — the line marker hops over the dot along the arc to the next line. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, arcHead, circle, line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'step-over',
  title: 'Step Over',
  category: 'developer',
  tier: 'paid',
  tags: ['step over', 'debugger', 'next', 'step', 'debug', 'continue'],
  states: ['idle', 'stepped'],
  duration: 520,
  parts: {
    arc: { d: arc(12, 14, 7, 180, 360) },
    head: { d: arcHead(12, 14, 7, 360, 3), origin: [19, 14] },
    dot: { d: circle(12, 19, 1), fill: 1 },
    marker: { d: line(3.5, 19, 6.5, 19), stepped: { x: 14 } },
  },
  transitions: {
    'idle>stepped': { marker: { ease: 'inOut', hop: 8 }, head: { delay: 0.55, span: 0.45, pop: 0.2 } },
    'stepped>idle': { marker: { ease: 'inOut', hop: 8 } },
  },
}));
