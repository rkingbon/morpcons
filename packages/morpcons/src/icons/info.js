/** @mc-source  Info ↔ Close — the "i" stem and dot stretch and cross into an X. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'info',
  title: 'Info',
  category: 'status',
  tier: 'free',
  tags: ['info', 'information', 'about', 'details', 'help', 'close', 'dismiss', 'tooltip'],
  states: ['info', 'close'],
  duration: 460,
  parts: {
    ring: { d: circle(12, 12, 9) },
    stem: { d: line(12, 11.5, 12, 16.5), close: { d: line(9, 9, 15, 15) } },
    dot: { d: line(12, 7.9, 12, 8.1), close: { d: line(15, 9, 9, 15) } },
  },
  timing: { stem: { ease: 'outBack' }, dot: { delay: 0.08, span: 0.92, ease: 'outBack' } },
  transitions: {
    'info>close': { ring: { pop: 0.06 } },
    'close>info': { ring: { pop: 0.06 } },
  },
}));
