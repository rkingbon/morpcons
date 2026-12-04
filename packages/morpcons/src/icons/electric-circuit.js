/** @mc-source  Circuit: open ↔ closed — the switch lever drops into contact, current closes the loop and the bulb glows with rays. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, polar } from '../shapes.js';

const ray = (deg) => {
  const a = polar(12, 8, 4.4, deg);
  const b = polar(12, 8, 6.2, deg);
  return { d: line(a[0], a[1], b[0], b[1]), draw: 0, closed: { draw: 1 } };
};

export default registerMorpCon(defineMorpCon({
  name: 'electric-circuit',
  title: 'Circuit',
  category: 'lab',
  tier: 'paid',
  tags: ['circuit', 'electric', 'switch', 'physics', 'current'],
  states: ['open', 'closed'],
  duration: 520,
  parts: {
    wireA: { d: poly([4, 12], [4, 8], [9.2, 8]) },
    wireB: { d: poly([4, 16], [4, 21], [8, 21]) },
    wireC: { d: poly([14.8, 8], [20, 8], [20, 21], [16, 21]) },
    plus: { d: line(2, 12, 6, 12) },
    minus: { d: line(3, 16, 5, 16) },
    lever: { d: line(8, 21, 16, 21), origin: [8, 21], rotate: -35, closed: { rotate: 0 } },
    bulb: { d: circle(12, 8, 2.8), fill: 0, closed: { fill: 1 } },
    r1: ray(-140),
    r2: ray(-90),
    r3: ray(-40),
  },
  transitions: {
    'open>closed': {
      lever: { span: 0.5, ease: 'outBack' },
      bulb: { delay: 0.45, span: 0.4, pop: 0.2 },
      r1: { delay: 0.6, span: 0.4 },
      r2: { delay: 0.65, span: 0.35 },
      r3: { delay: 0.6, span: 0.4 },
    },
    'closed>open': {
      r1: { span: 0.3 },
      r2: { span: 0.3 },
      r3: { span: 0.3 },
      bulb: { delay: 0.1, span: 0.4 },
      lever: { delay: 0.3, span: 0.7, ease: 'out' },
    },
  },
}));
