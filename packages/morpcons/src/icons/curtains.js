/** @mc-source  Curtains: closed ↔ open — the two panels slide apart along the rod and gather into flared drapes at the sides. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line, rect } from '../shapes.js';

// Left panel: top-left, top-right, inner waist, bottom-right, bottom-left, outer waist.
const left = (tr, waist, br) => blob([[4, 4, 0], [tr, 4, 0], [waist, 12.5], [br, 20.5, 0], [4, 20.5, 0], [4, 12.5]]);
const right = (tl, waist, bl) => blob([[20, 4, 0], [tl, 4, 0], [waist, 12.5], [bl, 20.5, 0], [20, 20.5, 0], [20, 12.5]]);

export default registerMorpCon(defineMorpCon({
  name: 'curtains',
  title: 'Curtains',
  category: 'household',
  tier: 'paid',
  tags: ['curtains', 'drapes', 'window', 'blinds', 'privacy'],
  states: ['closed', 'open'],
  duration: 620,
  parts: {
    rod: { d: line(2.5, 3, 21.5, 3) },
    window: { d: rect(9.5, 7, 5, 8, 1), opacity: 0, scale: 0.8, open: { opacity: 1, scale: 1 } },
    left: { d: left(11.2, 10.2, 11.2), open: { d: left(7.5, 5.8, 8.5) } },
    right: { d: right(12.8, 13.8, 12.8), open: { d: right(16.5, 18.2, 15.5) } },
  },
  transitions: {
    'closed>open': {
      left: { ease: 'out' }, right: { ease: 'out', delay: 0.05, span: 0.95 },
      window: { delay: 0.45, span: 0.55, ease: 'outBack' },
    },
    'open>closed': {
      window: { span: 0.35 },
      left: { ease: 'inOut' }, right: { ease: 'inOut', delay: 0.05, span: 0.95 },
    },
  },
}));
