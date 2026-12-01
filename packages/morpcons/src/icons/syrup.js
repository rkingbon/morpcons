/** @mc-source  Cough Syrup: empty → full — the bottle tips toward the spoon, a stream pours and the spoon fills. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const tilt = { rotate: 28, x: -0.5, y: -3 };
const pivot = [10, 20];

export default registerMorpCon(defineMorpCon({
  name: 'syrup',
  title: 'Cough Syrup',
  category: 'health',
  tier: 'paid',
  tags: ['syrup', 'cough', 'medicine', 'liquid', 'dose'],
  states: ['empty', 'full'],
  duration: 640,
  parts: {
    body: { d: rect(3, 10, 7, 10, 2), origin: pivot, full: tilt },
    neck: { d: 'M 5 10 L 5 6.5 L 8 6.5 L 8 10', origin: pivot, full: tilt },
    cap: { d: line(4.5, 4.5, 8.5, 4.5), origin: pivot, full: tilt },
    crossV: { d: line(6.5, 13.5, 6.5, 16.5), origin: pivot, full: tilt },
    crossH: { d: line(5, 15, 8, 15), origin: pivot, full: tilt },
    stream: { d: line(16.75, 7.5, 17.25, 16), opacity: 0, draw: 0, full: { draw: 1, opacity: 0 } },
    spoon: { d: 'M 14 18 L 20.5 18 A 3.25 3.25 0 0 1 14 18 Z', full: { fill: 1 } },
    handle: { d: line(20.5, 18, 22, 16.5) },
  },
  transitions: {
    'empty>full': {
      body: { span: 0.45, ease: 'out' },
      neck: { span: 0.45, ease: 'out' },
      cap: { span: 0.45, ease: 'out' },
      crossV: { span: 0.45, ease: 'out' },
      crossH: { span: 0.45, ease: 'out' },
      stream: { delay: 0.3, span: 0.55, flash: 1, ease: 'out' },
      spoon: { delay: 0.55, span: 0.45, ease: 'out' },
    },
    'full>empty': { spoon: { span: 0.5 } },
  },
}));
