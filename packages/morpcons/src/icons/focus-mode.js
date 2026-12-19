/** @mc-source  Focus Mode: off ↔ on — the side panels slide off both edges, leaving a single centered column of text. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const ROWS = [[8.5, 0], [12, 0], [15.5, 2]];
const parts = {
  frame: { d: rect(3, 4, 18, 16, 2) },
  left: { d: line(8, 4, 8, 20), on: { d: line(3, 4, 3, 20), opacity: 0 } },
  right: { d: line(16, 4, 16, 20), on: { d: line(21, 4, 21, 20), opacity: 0 } },
};
ROWS.forEach(([y, cut], i) => {
  parts[`t${i}`] = { d: line(10.5, y, 13.5 - cut * 0.5, y), on: { d: line(7.5, y, 16.5 - cut, y) } };
});

export default registerMorpCon(defineMorpCon({
  name: 'focus-mode',
  title: 'Focus Mode',
  category: 'layout',
  tier: 'paid',
  tags: ['focus mode', 'zen', 'distraction free', 'center', 'hide panels', 'writing'],
  states: ['off', 'on'],
  duration: 640,
  parts,
  timing: {
    left: { span: 0.55, ease: 'in' },
    right: { span: 0.55, ease: 'in' },
    ...Object.fromEntries(ROWS.map((_, i) => [`t${i}`, { delay: 0.3 + i * 0.07, span: 0.55, ease: 'outBack' }])),
  },
  transitions: {
    'on>off': {
      ...Object.fromEntries(ROWS.map((_, i) => [`t${i}`, { delay: 0, span: 0.5, ease: 'inOut' }])),
      left: { delay: 0.35, span: 0.55, ease: 'out' }, right: { delay: 0.35, span: 0.55, ease: 'out' },
    },
  },
}));
