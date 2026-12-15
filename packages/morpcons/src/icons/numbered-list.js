/** @mc-source  Numbered List: idle ↔ numbered — the three text lines slide right and the numbers 1 2 3 draw in at their left, one after another. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const YS = [5.5, 12, 18.5];
const DIGITS = [
  (y) => `M 3.5 ${y - 1.5} L 5.5 ${y - 2.5} L 5.5 ${y + 2.5}`,
  (y) => `M 3.5 ${y - 1.2} C 3.8 ${y - 3} 7.5 ${y - 2.9} 7.5 ${y - 1} C 7.5 ${y + 0.6} 4 ${y + 1.2} 3.5 ${y + 2.5} H 7.5`,
  (y) => `M 3.5 ${y - 2.5} H 7.5 L 5.4 ${y - 0.3} C 7 ${y - 0.5} 7.8 ${y + 0.4} 7.6 ${y + 1.4} C 7.3 ${y + 2.9} 4.8 ${y + 3} 3.6 ${y + 2}`,
];
const ENDS = [21, 21, 16];

const parts = {};
const timing = {};
const back = {};
YS.forEach((y, i) => {
  parts[`n${i}`] = { d: DIGITS[i](y), draw: 0, numbered: { draw: 1 } };
  parts[`l${i}`] = { d: line(3.5, y, ENDS[i], y), numbered: { d: line(11, y, ENDS[i], y) } };
  timing[`l${i}`] = { delay: i * 0.08, span: 0.45, ease: 'out' };
  timing[`n${i}`] = { delay: 0.32 + i * 0.13, span: 0.4, ease: 'out' };
  back[`n${i}`] = { delay: i * 0.06, span: 0.35, ease: 'in' };
  back[`l${i}`] = { delay: 0.3 + i * 0.06, span: 0.55, ease: 'outBack' };
});

export default registerMorpCon(defineMorpCon({
  name: 'numbered-list',
  title: 'Numbered List',
  category: 'text',
  tier: 'paid',
  tags: ['numbered list', 'ordered list', 'numbers', 'list', 'steps', 'ol'],
  states: ['idle', 'numbered'],
  duration: 640,
  parts,
  timing,
  transitions: { 'numbered>idle': back },
}));
