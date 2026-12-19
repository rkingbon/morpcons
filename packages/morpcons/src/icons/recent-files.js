/** @mc-source  Recent Files: idle ↔ updated — the clock badge on the page corner sweeps its minute hand round once to a new time. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const PAGE = 'M 14 3 L 7 3 A 2 2 0 0 0 5 5 L 5 19 A 2 2 0 0 0 7 21 L 17 21 A 2 2 0 0 0 19 19 L 19 8 Z';
const FOLD = 'M 14 3 L 14 6.5 A 1.5 1.5 0 0 0 15.5 8 L 19 8';
const C = [17, 17];

export default registerMorpCon(defineMorpCon({
  name: 'recent-files',
  title: 'Recent Files',
  category: 'documents',
  tier: 'paid',
  tags: ['recent', 'recently opened', 'last edited', 'history', 'files'],
  states: ['idle', 'updated'],
  duration: 760,
  parts: {
    m: { role: 'mask', d: circle(17, 17, 4.5), fill: 1, maskWidth: 3 },
    page: { d: PAGE, mask: 'm' },
    fold: { d: FOLD },
    l1: { d: line(8.5, 11, 13, 11) },
    face: { d: circle(17, 17, 4.5) },
    minute: { d: line(17, 17, 17, 14.3), origin: C, updated: { rotate: 450 } },
    hour: { d: line(17, 17, 15.4, 17), origin: C, updated: { rotate: 30 } },
  },
  timing: { minute: { ease: 'inOut' }, hour: { ease: 'inOut' } },
}));
