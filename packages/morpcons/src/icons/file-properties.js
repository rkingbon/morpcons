/** @mc-source  File Properties: idle ↔ shown — an info badge pops onto the page corner while the text lines settle into a short details list. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const PAGE = 'M 14 3 L 7 3 A 2 2 0 0 0 5 5 L 5 19 A 2 2 0 0 0 7 21 L 17 21 A 2 2 0 0 0 19 19 L 19 8 Z';
const FOLD = 'M 14 3 L 14 6.5 A 1.5 1.5 0 0 0 15.5 8 L 19 8';
const C = [17.5, 17.5];
const pop = { origin: C, opacity: 0, scale: 0.3, shown: { opacity: 1, scale: 1 } };
const row = (y, a, b) => `M 8.5 ${y} L ${a} ${y} M ${b} ${y} L 15.5 ${y}`;

export default registerMorpCon(defineMorpCon({
  name: 'file-properties',
  title: 'File Properties',
  category: 'documents',
  tier: 'paid',
  tags: ['properties', 'file info', 'metadata', 'details', 'attributes'],
  states: ['idle', 'shown'],
  duration: 560,
  parts: {
    m: { role: 'mask', d: circle(C[0], C[1], 4.2), fill: 1, maskWidth: 2.4, ...pop },
    page: { d: PAGE, mask: 'm' },
    fold: { d: FOLD },
    r1: { d: row(11, 11.75, 11.75), shown: { d: row(11, 9.5, 11.5) } },
    r2: { d: row(14.5, 11.75, 11.75), shown: { d: row(14.5, 9.5, 11.5), opacity: 0 } },
    ring: { d: circle(C[0], C[1], 4.2), ...pop },
    stem: { d: line(C[0], C[1] - 0.3, C[0], C[1] + 1.8), ...pop },
    dot: { d: circle(C[0], C[1] - 2.2, 0.2), ...pop },
  },
  timing: {
    m: { span: 0.6, ease: 'outBack' },
    ring: { span: 0.6, ease: 'outBack' },
    stem: { delay: 0.2, span: 0.6, ease: 'outBack' },
    dot: { delay: 0.3, span: 0.6, ease: 'outBack' },
    r1: { span: 0.5 },
    r2: { span: 0.4 },
  },
}));
