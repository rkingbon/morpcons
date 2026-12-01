/** @mc-source  Pencil Case: closed ↔ open — the zipper pull runs along the pouch and a pencil tip pokes out through the opened top. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, polygon, rect } from '../shapes.js';

// Pencil tilted 20° right of vertical, base at B (inside the pouch), with a pointed tip.
const T = (20 * Math.PI) / 180;
const u = [Math.sin(T), -Math.cos(T)];
const n = [Math.cos(T), Math.sin(T)];
const pencilPts = (bx, by, hw, len, tipLen) => {
  const at = (a, b) => [bx + a * u[0] + b * n[0], by + a * u[1] + b * n[1]];
  return [at(0, -hw), at(len, -hw), at(len + tipLen, 0), at(len, hw), at(0, hw)];
};
const pencil = (dy) => polygon(...pencilPts(10.8, 16 + dy, 1.6, 9.6, 3));
const hole = polygon(...pencilPts(10.8, 16, 3, 9.6, 4));

export default registerMorpCon(defineMorpCon({
  name: 'pencil-case',
  title: 'Pencil Case',
  category: 'learning',
  tier: 'paid',
  tags: ['pencil case', 'stationery', 'pouch', 'school supplies', 'pens'],
  states: ['closed', 'open'],
  duration: 600,
  parts: {
    slot: { role: 'mask', d: hole, fill: 1, origin: [12, 9], scale: 0, open: { scale: 1 } },
    pouch: { d: rect(2, 7.5, 20, 12.5, 5), mask: 'slot' },
    zip: { d: line(6.5, 11.5, 17.5, 11.5), open: { d: line(6.5, 11.5, 7, 11.5), draw: 0 } },
    pull: { d: poly([17.5, 11.5], [17.5, 14.5]), origin: [17.5, 11.5], open: { d: poly([6.5, 11.5], [6.5, 14.5]) } },
    pencil: { d: pencil(6), opacity: 0, open: { d: pencil(0), opacity: 1 } },
  },
  transitions: {
    'closed>open': {
      pull: { span: 0.55, ease: 'inOut', wiggle: 10 },
      zip: { span: 0.55, ease: 'inOut' },
      slot: { delay: 0.45, span: 0.3 },
      pencil: { delay: 0.45, span: 0.55, ease: 'outBack' },
    },
    'open>closed': {
      pencil: { span: 0.45, ease: 'in' },
      slot: { span: 0.45 },
      pull: { delay: 0.4, span: 0.6, ease: 'inOut' },
      zip: { delay: 0.4, span: 0.6, ease: 'inOut' },
    },
  },
}));
