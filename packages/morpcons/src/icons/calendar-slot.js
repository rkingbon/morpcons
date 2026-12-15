/** @mc-source  Calendar Slot: open ↔ booked — the empty slot in the calendar fills solid and a check stamps into it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const K = [14.5, 15.5];
const CHECK = poly([12.2, 15.7], [13.9, 17.4], [17, 13.8]);

export default registerMorpCon(defineMorpCon({
  name: 'calendar-slot',
  title: 'Calendar Slot',
  category: 'time',
  tier: 'paid',
  tags: ['slot', 'booking', 'appointment', 'availability', 'calendar'],
  states: ['open', 'booked'],
  duration: 600,
  parts: {
    m: { role: 'mask', d: CHECK, maskWidth: 1.6, origin: K, opacity: 0, draw: 0, scale: 1.5, booked: { opacity: 1, draw: 1, scale: 1 } },
    page: { d: rect(3, 4.5, 18, 16.5, 2.5) },
    header: { d: line(3, 9.5, 21, 9.5) },
    ringL: { d: line(8, 2.5, 8, 6.5) },
    ringR: { d: line(16, 2.5, 16, 6.5) },
    d1: { d: circle(7, 13.5, 0.2) },
    d2: { d: circle(7, 17.5, 0.2) },
    slot: { d: rect(10, 11.8, 9, 7.4, 1.6), origin: K, mask: 'm', booked: { fill: 1 } },
  },
  timing: {
    slot: { span: 0.5, ease: 'out', pop: 0.08 },
    m: { delay: 0.4, span: 0.6, ease: 'outBack' },
  },
  transitions: {
    'booked>open': { m: { delay: 0, span: 0.4, ease: 'in' }, slot: { delay: 0.3, span: 0.7, pop: 0 } },
  },
}));
