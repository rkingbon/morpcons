/** @mc-source  Vacuum: idle → cleaning — the head glides forward and the dust in front of it is sucked in, then it hums back and forth. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const dust = [[17, 20], [20.5, 20], [19, 16.8]];
const fwd = { x: 2.5 };
const machine = ['grip', 'pole', 'bag', 'head', 'wheel'];

export default registerMorpCon(defineMorpCon({
  name: 'vacuum',
  title: 'Vacuum',
  category: 'household',
  tier: 'free',
  tags: ['vacuum', 'hoover', 'clean', 'floor', 'chores'],
  states: ['idle', 'cleaning'],
  duration: 600,
  parts: {
    grip: { d: line(3.5, 3, 7, 3), cleaning: fwd },
    pole: { d: line(5.5, 3, 9.5, 16.5), cleaning: fwd },
    bag: { d: rect(7.3, 8, 4.5, 6, 1.6), origin: [9.5, 11], rotate: -16, cleaning: { ...fwd, rotate: -16 } },
    head: { d: rect(4, 16.5, 10, 4, 2), cleaning: fwd },
    wheel: { d: circle(6.5, 18.5, 0.6), fill: 1, cleaning: fwd },
    ...Object.fromEntries(dust.map(([x, y], i) => [`d${i}`, { d: circle(x, y, 0.7), fill: 1, origin: [x, y], cleaning: { x: -5, scale: 0, opacity: 0 } }])),
  },
  loops: {
    cleaning: (t) => Object.fromEntries(machine.map((k) => [k, { x: 0.6 * Math.sin(t / 160) }])),
  },
  transitions: {
    'idle>cleaning': {
      ...Object.fromEntries(machine.map((k) => [k, { span: 0.6, ease: 'inOut' }])),
      d0: { delay: 0.2, span: 0.45, ease: 'in' }, d1: { delay: 0.3, span: 0.45, ease: 'in' }, d2: { delay: 0.35, span: 0.45, ease: 'in' },
    },
    'cleaning>idle': {
      ...Object.fromEntries(machine.map((k) => [k, { span: 0.6, ease: 'inOut' }])),
      d0: { delay: 0.5, span: 0.4, ease: 'outBack' }, d1: { delay: 0.55, span: 0.4, ease: 'outBack' }, d2: { delay: 0.6, span: 0.4, ease: 'outBack' },
    },
  },
}));
