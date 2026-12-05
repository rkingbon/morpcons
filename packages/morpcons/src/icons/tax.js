/** @mc-source  Tax: idle ↔ filed — the form's bottom line is struck off and a check stamps on under the percent sign. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'tax',
  title: 'Tax',
  category: 'money',
  tier: 'paid',
  tags: ['tax', 'vat', 'filing', 'return', 'duty'],
  states: ['idle', 'filed'],
  revert: { filed: 1800 },
  duration: 560,
  parts: {
    sheet: { d: rect(4.5, 2.5, 15, 19, 2.5), origin: [12, 21.5] },
    slash: { d: line(14.5, 6.5, 9.5, 12.5) },
    dotA: { d: circle(9.8, 7, 1.2), fill: 1 },
    dotB: { d: circle(14.2, 12, 1.2), fill: 1 },
    line: { d: line(8.5, 17, 15.5, 17), filed: { draw: 0 } },
    check: { d: poly([9, 16.4], [11, 18.4], [15, 14.6]), origin: [12, 16.5], draw: 0, filed: { draw: 1 } },
  },
  transitions: {
    'idle>filed': { line: { span: 0.3 }, check: { delay: 0.3, span: 0.5, ease: 'out', pop: 0.3 }, sheet: { delay: 0.6, span: 0.4, pop: 0.04 } },
    'filed>idle': { check: { span: 0.35 }, line: { delay: 0.3, span: 0.5 } },
  },
}));
