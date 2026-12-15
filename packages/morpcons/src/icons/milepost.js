/** @mc-source  Milepost: idle ↔ passed — the post number ticks up and a speed line passes it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

// "1" and "2" drawn with the same commands so the digit morphs.
const one = 'M 11 6.6 C 11.5 6.3 12 5.9 12.4 5.4 C 12.4 7 12.4 8.6 12.4 10.2 L 12.4 10.2';
const two = 'M 10.4 6.6 C 10.8 5.4 13.6 5 13.6 6.9 C 13.6 8 11.2 9 10.4 10.2 L 13.8 10.2';
const lane = { x: 11, opacity: 0, draw: 1 };
const behind = { x: 0, opacity: 1 };

export default registerMorpCon(defineMorpCon({
  name: 'milepost',
  title: 'Milepost',
  category: 'maps',
  tier: 'paid',
  tags: ['milepost', 'marker', 'mile', 'kilometer', 'road'],
  states: ['idle', 'passed'],
  duration: 620,
  parts: {
    sign: { d: rect(7.5, 3, 9, 9.5, 2), origin: [12, 21] },
    num: { d: one, origin: [12, 21], passed: { d: two } },
    post: { d: line(12, 12.5, 12, 21), origin: [12, 21] },
    lineA: { d: line(3, 15.5, 8.5, 15.5), ...lane, passed: behind },
    lineB: { d: line(4.5, 19, 8.5, 19), ...lane, passed: behind },
  },
  transitions: {
    'idle>passed': {
      lineA: { span: 0.7, ease: 'out' }, lineB: { delay: 0.1, span: 0.7, ease: 'out' },
      num: { delay: 0.35, span: 0.55, ease: 'outBack' },
      sign: { delay: 0.3, span: 0.5, wiggle: 4 }, post: { delay: 0.3, span: 0.5, wiggle: 4 },
    },
    'passed>idle': { lineA: { span: 0.4 }, lineB: { span: 0.4 }, num: { delay: 0.2, span: 0.6 } },
  },
}));
