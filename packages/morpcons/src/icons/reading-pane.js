/** @mc-source  Reading Pane: off ↔ on — a split line slides in, the list squeezes left and text lines fill the right side. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const ROWS = [8, 12, 16];
const TEXT = [[8, 18.5], [11, 18.5], [14, 18.5], [17, 16]];

const parts = {
  frame: { d: rect(2, 3, 20, 18, 2) },
  split: { d: line(10, 3, 10, 21), x: 10, opacity: 0, on: { x: 0, opacity: 1 } },
};
ROWS.forEach((y, i) => {
  parts[`r${i}`] = { d: line(5.5, y, 18.5, y), on: { d: line(5.5, y, 7, y) } };
});
TEXT.forEach(([y, x2], i) => {
  parts[`t${i}`] = { d: line(13, y, x2, y), draw: 0, opacity: 0, on: { draw: 1, opacity: 1 } };
});

export default registerMorpCon(defineMorpCon({
  name: 'reading-pane',
  title: 'Reading Pane',
  category: 'inbox',
  tier: 'paid',
  tags: ['reading pane', 'preview', 'split view', 'layout', 'mail view', 'panel'],
  states: ['off', 'on'],
  duration: 620,
  parts,
  timing: {
    split: { span: 0.55, ease: 'out' },
    r0: { span: 0.55 }, r1: { span: 0.55 }, r2: { span: 0.55 },
    ...Object.fromEntries(TEXT.map((_, i) => [`t${i}`, { delay: 0.35 + i * 0.1, span: 0.35, ease: 'out' }])),
  },
}));
