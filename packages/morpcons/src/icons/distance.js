/** @mc-source  Distance: idle ↔ measuring — the end points fill, a length label pops and the dashes march from A to B. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

// three dashes along the diagonal between the endpoints
const dashes = [[7.4, 16.6, 9.2, 14.8], [11.1, 12.9, 12.9, 11.1], [14.8, 9.2, 16.6, 7.4]];
const dashParts = {};
dashes.forEach((c, i) => {
  dashParts[`d${i}`] = { d: line(...c), draw: 1, measuring: { draw: 1 } };
});

export default registerMorpCon(defineMorpCon({
  name: 'distance',
  title: 'Distance',
  category: 'maps',
  tier: 'free',
  tags: ['distance', 'measure', 'ruler', 'length', 'map'],
  states: ['idle', 'measuring'],
  duration: 600,
  parts: {
    a: { d: circle(5, 19, 2.2), origin: [5, 19], measuring: { fill: 1 } },
    b: { d: circle(19, 5, 2.2), origin: [19, 5], measuring: { fill: 1 } },
    ...dashParts,
    label: { d: rect(3, 3.5, 8, 4.5, 2.25), origin: [7, 5.75], scale: 0.4, opacity: 0, measuring: { scale: 1, opacity: 1 } },
  },
  loops: {
    // dashes march from A towards B while measuring
    measuring: (t) => {
      const p = ((t % 900) / 900) * 3.7;
      const o = { x: p, y: -p };
      const fade = (i) => (i === 2 ? 1 - (t % 900) / 900 : i === 0 ? Math.min(1, (t % 900) / 300) : 1);
      return { d0: { ...o, opacity: fade(0) }, d1: o, d2: { ...o, opacity: fade(2) } };
    },
  },
  transitions: {
    'idle>measuring': {
      a: { span: 0.3 },
      b: { delay: 0.65, span: 0.35, pop: 0.25 },
      label: { delay: 0.6, span: 0.4, ease: 'outBack' },
    },
    'measuring>idle': {
      label: { span: 0.35 },
      a: { delay: 0.3, span: 0.7 }, b: { delay: 0.3, span: 0.7 },
    },
  },
}));
