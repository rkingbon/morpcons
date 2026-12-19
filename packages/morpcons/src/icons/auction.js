/** @mc-source  Auction: idle ↔ sold — the gavel swings down onto the sound block with a small impact burst. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const W = [20.5, 14.5];
const up = { origin: W, rotate: 35, sold: { rotate: 0 } };

export default registerMorpCon(defineMorpCon({
  name: 'auction',
  title: 'Auction',
  category: 'retail',
  tier: 'paid',
  tags: ['auction', 'bid', 'gavel', 'sold', 'marketplace'],
  states: ['idle', 'sold'],
  duration: 700,
  parts: {
    block: { d: rect(2.5, 18.5, 11, 3, 1.2) },
    head: { d: rect(5.5, 10.5, 5, 8, 1.2), ...up },
    handle: { d: line(10.5, 14.5, 20.5, 14.5), ...up },
    burst: {
      d: 'M 3.8 16.5 L 2.2 15.2 M 4 13.6 L 2.2 13 M 12 16.5 L 13.6 15.2',
      opacity: 0, scale: 0.4, origin: [8, 18], sold: { opacity: 1, scale: 1 },
    },
  },
  timing: { head: { span: 0.45, ease: 'in' }, handle: { span: 0.45, ease: 'in' }, burst: { delay: 0.4, span: 0.4, ease: 'outBack' } },
  transitions: {
    'sold>idle': { head: { span: 0.6, ease: 'out' }, handle: { span: 0.6, ease: 'out' }, burst: { delay: 0, span: 0.3 } },
  },
}));
