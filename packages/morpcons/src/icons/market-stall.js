/** @mc-source  Market Stall: closed ↔ open — the rolled-up striped awning drops down into a pointed valance and goods pop onto the counter. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

// Awning: thin rolled bar (b = 0) or a deep band with a pointed valance.
const awning = (y, b) =>
  `M 3 3.5 L 21 3.5 L 21 ${y} L 18 ${y + b} L 15 ${y} L 12 ${y + b} L 9 ${y} L 6 ${y + b} L 3 ${y} Z`;
const goods = (o) => ({ origin: o, opacity: 0, scale: 0, y: -2, open: { opacity: 1, scale: 1, y: 0 } });

export default registerMorpCon(defineMorpCon({
  name: 'market-stall',
  title: 'Market Stall',
  category: 'retail',
  tier: 'paid',
  tags: ['stall', 'market', 'booth', 'vendor', 'fair', 'shop'],
  states: ['closed', 'open'],
  duration: 720,
  parts: {
    awning: { d: awning(5.5, 0), open: { d: awning(7.5, 2) } },
    stripe1: { d: line(9, 3.5, 9, 5.5), open: { d: line(9, 3.5, 9, 7.5) } },
    stripe2: { d: line(15, 3.5, 15, 5.5), open: { d: line(15, 3.5, 15, 7.5) } },
    posts: { d: 'M 4.5 5.5 L 4.5 21 M 19.5 5.5 L 19.5 21', open: { d: 'M 4.5 8.5 L 4.5 21 M 19.5 8.5 L 19.5 21' } },
    counter: { d: line(2.5, 15.5, 21.5, 15.5) },
    fruit: { d: circle(9.5, 13.3, 1.6), ...goods([9.5, 15]) },
    crate: { d: rect(13, 11.5, 4, 3.5, 0.8), ...goods([15, 15]) },
  },
  transitions: {
    'closed>open': {
      awning: { span: 0.6, ease: 'outBack' }, stripe1: { span: 0.6, ease: 'outBack' }, stripe2: { span: 0.6, ease: 'outBack' },
      posts: { span: 0.6, ease: 'outBack' },
      fruit: { delay: 0.45, span: 0.5, ease: 'outBack' }, crate: { delay: 0.55, span: 0.45, ease: 'outBack' },
    },
    'open>closed': {
      fruit: { span: 0.35 }, crate: { span: 0.35 },
      awning: { delay: 0.3, span: 0.7 }, stripe1: { delay: 0.3, span: 0.7 }, stripe2: { delay: 0.3, span: 0.7 }, posts: { delay: 0.3, span: 0.7 },
    },
  },
}));
