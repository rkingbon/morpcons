/** @mc-source  Unsaved Changes: saved ↔ modified — a solid dot pops onto the page corner and pulses softly. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const PAGE = 'M 14 3 L 7 3 A 2 2 0 0 0 5 5 L 5 19 A 2 2 0 0 0 7 21 L 17 21 A 2 2 0 0 0 19 19 L 19 8 Z';
const FOLD = 'M 14 3 L 14 6.5 A 1.5 1.5 0 0 0 15.5 8 L 19 8';
const D = [18, 18];
const pop = { origin: D, opacity: 0, scale: 0.2, modified: { opacity: 1, scale: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'file-modified',
  title: 'Unsaved Changes',
  category: 'documents',
  tier: 'paid',
  tags: ['unsaved', 'modified', 'changed', 'dirty', 'pending save'],
  states: ['saved', 'modified'],
  duration: 520,
  parts: {
    m: { role: 'mask', d: circle(D[0], D[1], 2.6), fill: 1, maskWidth: 4.4, ...pop },
    page: { d: PAGE, mask: 'm' },
    fold: { d: FOLD },
    l1: { d: line(9, 12, 15, 12) },
    l2: { d: line(9, 16, 12.5, 16) },
    dot: { d: circle(D[0], D[1], 2.6), fill: 1, ...pop },
  },
  loops: { modified: (t) => ({ dot: { scale: 1 + Math.sin(t / 260) * 0.12 } }) },
  timing: {
    m: { span: 0.6, ease: 'outBack' },
    dot: { span: 0.6, ease: 'outBack' },
  },
}));
