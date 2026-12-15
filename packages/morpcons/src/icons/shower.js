/** @mc-source  Shower: off ↔ on — water streams fan out of the shower head and keep falling. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const pipe = 'M 4 21 L 4 6.5 C 4 4.5 5.5 3 7.5 3 L 12 3 C 14 3 15 4.2 15 6';
const head = 'M 10.5 9.5 C 10.5 7.3 12.5 6 15 6 C 17.5 6 19.5 7.3 19.5 9.5 Z';
const streams = [[12, 12, 10.5, 15.5], [15, 12, 15, 16], [18, 12, 19.5, 15.5], [11, 17.5, 10, 20.5], [15, 18, 15, 21], [19, 17.5, 20, 20.5]];

export default registerMorpCon(defineMorpCon({
  name: 'shower',
  title: 'Shower',
  category: 'household',
  tier: 'free',
  tags: ['shower', 'bathroom', 'water', 'wash', 'head'],
  states: ['off', 'on'],
  duration: 520,
  parts: {
    pipe: { d: pipe },
    head: { d: head },
    ...Object.fromEntries(streams.map(([x1, y1, x2, y2], i) => [`s${i}`, { d: line(x1, y1, x2, y2), draw: 0, on: { draw: 1 } }])),
  },
  loops: {
    on: (t) => Object.fromEntries(streams.map((_, i) => [`s${i}`, { y: 0.7 * ((t / 260 + (i >= 3 ? 0.5 : 0)) % 1), opacity: 0.6 + 0.4 * Math.cos(((t / 260 + (i >= 3 ? 0.5 : 0)) % 1) * Math.PI * 2) }])),
  },
  transitions: {
    'off>on': Object.fromEntries(streams.map((_, i) => [`s${i}`, { delay: (i >= 3 ? 0.3 : 0) + (i % 3) * 0.05, span: 0.5, ease: 'out' }])),
    'on>off': Object.fromEntries(streams.map((_, i) => [`s${i}`, { delay: (i >= 3 ? 0.15 : 0), span: 0.4 }])),
  },
}));
