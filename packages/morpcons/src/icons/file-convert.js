/** @mc-source  Convert File: a ↔ b — the circular arrows on the corner spin and the page's text lines flip into code brackets (and back). */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, arcHead, circle, poly } from '../shapes.js';

const PAGE = 'M 14 3 L 7 3 A 2 2 0 0 0 5 5 L 5 19 A 2 2 0 0 0 7 21 L 17 21 A 2 2 0 0 0 19 19 L 19 8 Z';
const FOLD = 'M 14 3 L 14 6.5 A 1.5 1.5 0 0 0 15.5 8 L 19 8';
const C = [18, 18];
const R = 3.4;
const spin = { origin: C, b: { rotate: 180 } };
const glyph = { origin: [11, 12] };

export default registerMorpCon(defineMorpCon({
  name: 'file-convert',
  title: 'Convert File',
  category: 'documents',
  tier: 'paid',
  tags: ['convert', 'format', 'transform', 'pdf to doc', 'change type'],
  states: ['a', 'b'],
  duration: 680,
  parts: {
    m: { role: 'mask', d: circle(C[0], C[1], 4.1), fill: 1, maskWidth: 2 },
    page: { d: PAGE, mask: 'm' },
    fold: { d: FOLD },
    t1: { d: poly([8, 11], [11, 11], [14, 11]), ...glyph, b: { d: poly([9.5, 9.5], [7.5, 12], [9.5, 14.5]) } },
    t2: { d: poly([8, 14.5], [10, 14.5], [12, 14.5]), ...glyph, b: { d: poly([12.5, 9.5], [14.5, 12], [12.5, 14.5]) } },
    a1: { d: arc(C[0], C[1], R, -160, -20) + ' ' + arcHead(C[0], C[1], R, -20, 1.6), ...spin },
    a2: { d: arc(C[0], C[1], R, 20, 160) + ' ' + arcHead(C[0], C[1], R, 160, 1.6), ...spin },
  },
  timing: {
    a1: { span: 0.8, ease: 'inOut' },
    a2: { span: 0.8, ease: 'inOut' },
    t1: { delay: 0.15, span: 0.7, ease: 'outBack', pop: -0.25 },
    t2: { delay: 0.2, span: 0.7, ease: 'outBack', pop: -0.25 },
  },
}));
