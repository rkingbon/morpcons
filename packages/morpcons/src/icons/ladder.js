/** @mc-source  Ladder: folded ↔ open — the straight ladder's rails swing apart at the top into an A-frame step ladder. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const TOP = 3;
const BOT = 21;
// open A-frame: legs lean together at the top and spread to the feet
const xa = (y) => 11 - (4.5 * (y - TOP)) / (BOT - TOP);
const xb = (y) => 13 + (4.5 * (y - TOP)) / (BOT - TOP);
const rung = (y) => ({ d: line(8, y, 16, y), open: { d: line(xa(y), y, xb(y), y) } });

export default registerMorpCon(defineMorpCon({
  name: 'ladder',
  title: 'Ladder',
  category: 'workshop',
  tier: 'paid',
  tags: ['ladder', 'climb', 'step', 'reach'],
  states: ['folded', 'open'],
  duration: 560,
  parts: {
    legA: { d: line(8, TOP, 8, BOT), open: { d: line(xa(TOP), TOP, xa(BOT), BOT) } },
    legB: { d: line(16, TOP, 16, BOT), open: { d: line(xb(TOP), TOP, xb(BOT), BOT) } },
    r1: rung(7.5),
    r2: rung(12),
    r3: rung(16.5),
  },
  transitions: {
    'folded>open': { legA: { ease: 'outBack' }, legB: { ease: 'outBack' }, r1: { ease: 'outBack' }, r2: { ease: 'outBack' }, r3: { ease: 'outBack' } },
  },
}));
