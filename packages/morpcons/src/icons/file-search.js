/** @mc-source  Search Files: idle ↔ found — the magnifier badge pulses and one text line on the page highlights. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const LENS = circle(16, 16, 3);
const HANDLE = line(18.2, 18.2, 21, 21);

export default registerMorpCon(defineMorpCon({
  name: 'file-search',
  title: 'Search Files',
  category: 'documents',
  tier: 'free',
  tags: ['search files', 'find', 'lookup', 'document search', 'query'],
  states: ['idle', 'found'],
  duration: 560,
  parts: {
    m: { role: 'mask', d: LENS, fill: 1, maskWidth: 2.4 },
    page: { d: 'M 14 3 L 7 3 A 2 2 0 0 0 5 5 L 5 19 A 2 2 0 0 0 7 21 L 17 21 A 2 2 0 0 0 19 19 L 19 8 Z', mask: 'm' },
    fold: { d: 'M 14 3 L 14 6.5 A 1.5 1.5 0 0 0 15.5 8 L 19 8' },
    l1: { d: line(8, 9, 10.5, 9) },
    l2: { d: line(8, 12.5, 12, 12.5) },
    hl: { d: rect(7.5, 11.5, 5, 2, 1), origin: [8, 12.5], opacity: 0, scale: 0.6, found: { opacity: 1, fill: 1, scale: 1 } },
    lens: { d: LENS, origin: [16, 16] },
    handle: { d: HANDLE, origin: [16, 16] },
  },
  timing: { hl: { delay: 0.3, span: 0.7, ease: 'outBack' } },
  transitions: { 'idle>found': { lens: { pop: 0.1, span: 0.6 }, handle: { pop: 0.1, span: 0.6 } } },
}));
