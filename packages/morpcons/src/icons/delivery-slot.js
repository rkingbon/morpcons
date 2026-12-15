/** @mc-source  Delivery Slot: open → booked — the middle time window fills in with a pop and a check appears beside it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'delivery-slot',
  title: 'Delivery Slot',
  category: 'shipping',
  tier: 'paid',
  tags: ['delivery slot', 'time window', 'booking', 'schedule', 'groceries'],
  states: ['open', 'booked'],
  duration: 560,
  parts: {
    frame: { d: rect(3, 3, 18, 18, 2.5) },
    head: { d: line(3, 7.5, 21, 7.5) },
    s1: { d: rect(7, 11, 10, 0, 0) },
    s2: { d: rect(7, 14.5, 6, 0, 0), origin: [10, 14.5], booked: { d: rect(6.5, 13.5, 7, 2, 1), fill: 1 } },
    s3: { d: rect(7, 18, 10, 0, 0) },
    check: { d: poly([15.5, 14.6], [16.6, 15.7], [18.5, 13.6]), draw: 0, booked: { draw: 1 } },
  },
  transitions: {
    'open>booked': { s2: { span: 0.4, pop: 0.2 }, check: { delay: 0.4, span: 0.6, ease: 'out' } },
    'booked>open': { check: { span: 0.3 }, s2: { delay: 0.2, span: 0.5 } },
  },
}));
