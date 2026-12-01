/** @mc-source  Serving Cloche: covered ↔ revealed — the dome lifts and tips back on its handle, letting steam escape. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

const steam = (x) => blob([[x, 17], [x + 0.9, 15.6], [x, 14.2], [x + 0.9, 12.8]], { closed: false });
const lid = { origin: [20, 16], revealed: { rotate: 22, x: -0.5, y: -1.2 } };

export default registerMorpCon(defineMorpCon({
  name: 'cloche',
  title: 'Serving Cloche',
  category: 'food',
  tier: 'paid',
  tags: ['cloche', 'serve', 'dish', 'restaurant', 'dinner'],
  states: ['covered', 'revealed'],
  duration: 600,
  parts: {
    plate: { d: line(2.5, 19.5, 21.5, 19.5) },
    dome: { d: 'M 4 16 A 8 8 0 0 1 20 16 Z', ...lid },
    knob: { d: line(12, 8, 12, 6), ...lid },
    steamA: { d: steam(7.5), draw: 0, y: 1, revealed: { draw: 1, y: 0 } },
    steamB: { d: steam(11.5), draw: 0, y: 1, revealed: { draw: 1, y: 0 } },
  },
  transitions: {
    'covered>revealed': {
      dome: { span: 0.65, ease: 'outBack' },
      knob: { span: 0.65, ease: 'outBack' },
      steamA: { delay: 0.35, span: 0.6, ease: 'out' },
      steamB: { delay: 0.45, span: 0.55, ease: 'out' },
    },
    'revealed>covered': {
      steamA: { span: 0.35 },
      steamB: { span: 0.35 },
      dome: { delay: 0.2, span: 0.8, ease: 'out' },
      knob: { delay: 0.2, span: 0.8, ease: 'out' },
    },
  },
}));
