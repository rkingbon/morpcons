/** @mc-source  Igloo: idle ↔ lit — a warm glow fills the arched entrance and the ice block lines brighten. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const joint = (d, delay) => ({ part: { d, opacity: 0.7, lit: { opacity: 1 } }, delay });
const joints = {
  course: joint(line(4.7, 13, 19.3, 13), 0.3),
  j1: joint(line(12, 9, 12, 13), 0.4),
  j2: joint(line(7, 13, 7, 20), 0.45),
  j3: joint(line(17, 13, 17, 20), 0.45),
};

export default registerMorpCon(defineMorpCon({
  name: 'igloo',
  title: 'Igloo',
  category: 'architecture',
  tier: 'paid',
  tags: ['igloo', 'snow', 'ice', 'shelter', 'arctic'],
  states: ['idle', 'lit'],
  duration: 600,
  parts: {
    dome: { d: 'M 3 20 A 9 12 0 0 1 21 20 Z' },
    door: { d: 'M 10 20 L 10 18 A 2 2 0 0 1 14 18 L 14 20', origin: [12, 20], lit: { fill: 1 } },
    ...Object.fromEntries(Object.entries(joints).map(([k, v]) => [k, v.part])),
  },
  transitions: {
    'idle>lit': {
      door: { span: 0.45, pop: 0.12, ease: 'out' },
      ...Object.fromEntries(Object.entries(joints).map(([k, v]) => [k, { delay: v.delay, span: 0.5 }])),
    },
    'lit>idle': {
      ...Object.fromEntries(Object.keys(joints).map((k) => [k, { span: 0.5 }])),
      door: { delay: 0.3, span: 0.7 },
    },
  },
}));
