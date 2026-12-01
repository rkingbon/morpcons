/** @mc-source  Page Number: idle ↔ next — on a folded page, the 1 beside the # bends into a 2 with a little hop. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line, poly } from '../shapes.js';

const open = { closed: false };
// digits scaled into the box x 13.8–17.8, y 11.5–18 (same 6-point stroke, so 1 morphs into 2)
const one = blob([[14.6, 12.8], [16.6, 11.5, 0], [16.6, 13.6], [16.6, 15.8], [16.6, 18, 0], [16.6, 18, 0]], open);
const two = blob([[14, 12.8], [15.9, 11.5], [17.7, 12.9], [17, 14.8], [14, 18, 0], [18, 18, 0]], open);
const DIGIT = [16, 14.75];

export default registerMorpCon(defineMorpCon({
  name: 'page-number',
  title: 'Page Number',
  category: 'type',
  tier: 'paid',
  tags: ['page number', 'pagination', 'page', 'numbering', 'document', 'footer'],
  states: ['idle', 'next'],
  duration: 500,
  parts: {
    page: { d: 'M 14 2.5 L 6 2.5 A 2 2 0 0 0 4 4.5 L 4 19.5 A 2 2 0 0 0 6 21.5 L 18 21.5 A 2 2 0 0 0 20 19.5 L 20 8.5 Z' },
    fold: { d: poly([14, 2.5], [14, 8.5], [20, 8.5]) },
    h1: { d: line(8.4, 11.5, 7.8, 18) },
    h2: { d: line(11.2, 11.5, 10.6, 18) },
    h3: { d: line(6.8, 13.6, 12.3, 13.6) },
    h4: { d: line(6.5, 15.9, 12, 15.9) },
    digit: { d: one, origin: DIGIT, next: { d: two } },
  },
  transitions: {
    'idle>next': { digit: { ease: 'outBack', hop: 1.5 } },
  },
}));
