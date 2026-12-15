/** @mc-source  Average: scattered ↔ averaged — uneven bars level out to the same height as the dashed average line draws across above them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

const XS = [3, 8, 13, 18];
const TOPS = [9, 15, 5, 13];
const LEVEL = 11;
const parts = {
  avg: {
    d: 'M 2 8 L 3.5 8 M 6 8 L 7.5 8 M 10 8 L 11.5 8 M 14 8 L 15.5 8 M 18 8 L 19.5 8',
    draw: 0.15,
    opacity: 0.5,
    averaged: { draw: 1, opacity: 1 },
  },
};
const timing = { avg: { delay: 0.35, span: 0.65, ease: 'out' } };
XS.forEach((x, i) => {
  parts[`b${i}`] = { d: rect(x, TOPS[i], 3, 20 - TOPS[i], 1), fill: 1, averaged: { d: rect(x, LEVEL, 3, 20 - LEVEL, 1) } };
  timing[`b${i}`] = { delay: i * 0.07, span: 0.7, ease: 'outBack' };
});

export default registerMorpCon(defineMorpCon({
  name: 'mean',
  title: 'Average',
  category: 'math',
  tier: 'paid',
  tags: ['average', 'mean', 'median', 'statistics', 'level'],
  states: ['scattered', 'averaged'],
  duration: 720,
  parts,
  timing,
  transitions: { 'averaged>scattered': { avg: { delay: 0, span: 0.4, ease: 'in' } } },
}));
