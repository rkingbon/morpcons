/** @mc-source  Truck Load: empty → half → full — boxes drop into the trailer from the back to the front. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, rect } from '../shapes.js';

const box = (x) => rect(x, 9.5, 4, 5.5, 0.8);
const off = { opacity: 0, y: -5 };
const on = { opacity: 1, y: 0 };

export default registerMorpCon(defineMorpCon({
  name: 'truck-load',
  title: 'Truck Load',
  category: 'shipping',
  tier: 'paid',
  tags: ['load', 'capacity', 'freight', 'full truckload', 'ltl'],
  states: ['empty', 'half', 'full'],
  duration: 560,
  parts: {
    trailer: { d: rect(2, 5.5, 14, 12, 1.5) },
    cab: { d: 'M 16 9 L 19 9 L 22 12.5 L 22 17.5 L 16 17.5' },
    wA: { d: circle(6, 19, 1.8) },
    wB: { d: circle(18.5, 19, 1.8) },
    b1: { d: box(4.5), ...off, half: on, full: on },
    b2: { d: box(9.5), ...off, full: on },
  },
  transitions: {
    'empty>half': { b1: { span: 0.6, ease: 'outBack' } },
    'half>full': { b2: { span: 0.6, ease: 'outBack' } },
    'full>empty': { b2: { span: 0.4, ease: 'in' }, b1: { delay: 0.3, span: 0.4, ease: 'in' } },
    'empty>full': { b1: { span: 0.6, ease: 'outBack' }, b2: { delay: 0.3, span: 0.6, ease: 'outBack' } },
    'full>half': { b2: { span: 0.5, ease: 'in' } },
    'half>empty': { b1: { span: 0.5, ease: 'in' } },
  },
}));
