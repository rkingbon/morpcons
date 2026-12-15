/** @mc-source  Basket: empty ↔ full — a fruit and a box bounce into the woven basket and its handle sways. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line, polygon, rect } from '../shapes.js';

const drop = { opacity: 0, y: -7, full: { opacity: 1, y: 0 } };

export default registerMorpCon(defineMorpCon({
  name: 'basket',
  title: 'Basket',
  category: 'retail',
  tier: 'free',
  tags: ['basket', 'shopping', 'grocery', 'items', 'cart'],
  states: ['empty', 'full'],
  duration: 700,
  parts: {
    handle: { d: arc(12, 10, 7, 180, 360), origin: [12, 10] },
    rim: { d: line(2.5, 10, 21.5, 10) },
    body: { d: polygon([4, 10], [5.6, 20], [18.4, 20], [20, 10]) },
    w1: { d: line(9, 13, 9.3, 17) },
    w2: { d: line(12, 13, 12, 17) },
    w3: { d: line(15, 13, 14.7, 17) },
    fruit: { d: circle(8.6, 7.8, 1.9), ...drop },
    box: { d: rect(12.2, 5.8, 4.2, 4.2, 0.8), ...drop },
  },
  timing: {
    fruit: { span: 0.55, ease: 'outBack' },
    box: { delay: 0.2, span: 0.55, ease: 'outBack' },
  },
  transitions: {
    'empty>full': { handle: { delay: 0.45, span: 0.55, wiggle: 10 } },
    'full>empty': { fruit: { delay: 0.15, span: 0.5, ease: 'in' }, box: { delay: 0, span: 0.5, ease: 'in' }, handle: { delay: 0.4, span: 0.6, wiggle: 6 } },
  },
}));
