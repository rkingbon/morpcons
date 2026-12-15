/** @mc-source  Toy Blocks: loose → stacked — the tumbled blocks straighten up and the third one hops onto the other two. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

const block = (x, y) => rect(x, y, 6, 6, 1.2);

export default registerMorpCon(defineMorpCon({
  name: 'toy-blocks',
  title: 'Toy Blocks',
  category: 'games',
  tier: 'paid',
  tags: ['blocks', 'toy', 'building', 'kids', 'stack'],
  states: ['loose', 'stacked'],
  duration: 640,
  parts: {
    a: { d: block(5, 15), origin: [8, 21], x: -2.5, rotate: -8, stacked: { x: 0, rotate: 0 } },
    b: { d: block(13, 15), origin: [16, 21], x: 2.5, rotate: 0, stacked: { x: 0, rotate: 0 } },
    c: { d: block(9, 7), origin: [12, 13], y: 8, rotate: 12, stacked: { y: 0, rotate: 0 } },
  },
  transitions: {
    'loose>stacked': {
      a: { span: 0.45, ease: 'out' }, b: { span: 0.45, ease: 'out' },
      c: { delay: 0.25, span: 0.75, ease: 'outBack' },
    },
    'stacked>loose': { c: { span: 0.6, ease: 'in' }, a: { delay: 0.45, span: 0.55, ease: 'outBack' }, b: { delay: 0.45, span: 0.55, ease: 'outBack' } },
  },
}));
