/** @mc-source  Lunchbox: closed ↔ open — the latch lifts, the lid hinges back on the left and an apple and a sandwich peek out. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, polygon, rect } from '../shapes.js';

const lid = { origin: [3, 13], open: { rotate: -6, y: -4.5 } };

export default registerMorpCon(defineMorpCon({
  name: 'lunchbox',
  title: 'Lunchbox',
  category: 'food',
  tier: 'paid',
  tags: ['lunchbox', 'lunch', 'school', 'packed', 'bento'],
  states: ['closed', 'open'],
  duration: 560,
  parts: {
    body: { d: rect(3, 13, 18, 8, 3.5) },
    lid: { d: rect(3, 10, 18, 3, 1.5), ...lid },
    handle: { d: 'M 8.5 10 L 8.5 8.5 A 1.5 1.5 0 0 1 10 7 L 14 7 A 1.5 1.5 0 0 1 15.5 8.5 L 15.5 10', ...lid },
    sandwich: { d: polygon([7.5, 13], [10.5, 10], [13.5, 13]), scale: 0, origin: [10.5, 13], open: { scale: 1 } },
    apple: { d: circle(17.5, 11.3, 1.7), scale: 0, origin: [17.5, 13], open: { scale: 1 } },
    latch: { d: rect(11.2, 11.5, 1.6, 3, 0.6), fill: 1, open: { scale: 0 }, origin: [12, 13] },
  },
  transitions: {
    'closed>open': {
      latch: { span: 0.4, ease: 'out' },
      lid: { delay: 0.2, span: 0.8, ease: 'outBack' },
      handle: { delay: 0.2, span: 0.8, ease: 'outBack' },
      sandwich: { delay: 0.5, span: 0.5, ease: 'outBack' },
      apple: { delay: 0.6, span: 0.4, ease: 'outBack' },
    },
    'open>closed': {
      apple: { span: 0.3 },
      sandwich: { span: 0.35 },
      lid: { span: 0.7, ease: 'spring' },
      handle: { span: 0.7, ease: 'spring' },
      latch: { delay: 0.6, span: 0.4, ease: 'in' },
    },
  },
}));
