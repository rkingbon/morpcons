/** @mc-source  Groceries: empty ↔ full — the tote's handles flop aside and a fruit and a leafy top pop up out of the bag. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle } from '../shapes.js';

const bag = (top, w) => `M ${5 + w} ${top} L ${19 - w} ${top} L 18 21 L 6 21 Z`;
const leaf = blob([[15, 10, 0], [14.2, 6.5], [18, 3.5, 0], [18.5, 7.5]]);

export default registerMorpCon(defineMorpCon({
  name: 'produce-bag',
  title: 'Groceries',
  category: 'food',
  tier: 'free',
  tags: ['groceries', 'bag', 'produce', 'supermarket', 'food'],
  states: ['empty', 'full'],
  duration: 560,
  parts: {
    bag: { d: bag(10.5, 0.5), full: { d: bag(10, 0) } },
    handleL: { d: 'M 7.5 10.5 C 7.5 3.5 11 3.5 11 10.5', full: { d: 'M 6.5 10 C 3 6 3 6 7.5 6.5' } },
    handleR: { d: 'M 13 10.5 C 13 3.5 16.5 3.5 16.5 10.5', full: { d: 'M 17.5 10 C 21 6 21 6 16.5 6.5' } },
    fruit: { d: circle(10, 8, 2.6), y: 4, opacity: 0, full: { y: 0, opacity: 1 } },
    leaf: { d: leaf, origin: [15, 10], y: 4, opacity: 0, full: { y: 0, opacity: 1 } },
  },
  transitions: {
    'empty>full': {
      handleL: { span: 0.5, ease: 'inOut' },
      handleR: { span: 0.5, ease: 'inOut' },
      fruit: { delay: 0.25, span: 0.7, ease: 'outBack' },
      leaf: { delay: 0.35, span: 0.65, ease: 'outBack' },
    },
    'full>empty': {
      leaf: { span: 0.45, ease: 'in' },
      fruit: { delay: 0.05, span: 0.45, ease: 'in' },
      handleL: { delay: 0.3, span: 0.7, ease: 'outBack' },
      handleR: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
  },
}));
