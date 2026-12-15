/** @mc-source  Spam: idle ↔ flagged — a warning octagon with an exclamation mark pops onto the envelope's corner. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, polar, polygon, rect } from '../shapes.js';

const B = [18, 17];
const OCT = polygon(...Array.from({ length: 8 }, (_, i) => polar(B[0], B[1], 4.2, 22.5 + i * 45)));
const pop = { origin: B, opacity: 0, scale: 0.3, flagged: { opacity: 1, scale: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'spam',
  title: 'Spam',
  category: 'inbox',
  tier: 'free',
  tags: ['spam', 'junk', 'unwanted', 'mail', 'filter', 'report'],
  states: ['idle', 'flagged'],
  duration: 520,
  parts: {
    m: { role: 'mask', d: OCT, fill: 1, maskWidth: 2.4, ...pop },
    body: { d: rect(2, 4, 16, 13, 2), mask: 'm' },
    flap: { d: poly([2, 7], [10, 12], [18, 7]), mask: 'm' },
    oct: { d: OCT, ...pop },
    bar: { d: line(18, 15, 18, 17.2), ...pop },
    dot: { d: circle(18, 19.3, 0.2), ...pop },
  },
  timing: {
    m: { span: 0.6, ease: 'outBack' },
    oct: { span: 0.6, ease: 'outBack' },
    bar: { delay: 0.25, span: 0.6, ease: 'outBack' },
    dot: { delay: 0.35, span: 0.6, ease: 'outBack' },
  },
}));
