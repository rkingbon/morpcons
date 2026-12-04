/** @mc-source  Queue Ticket: waiting ↔ called — the number on the ticket bends from 2 into 3 and the ticket hops. */
import { blob } from '../shapes.js';
import { defineMorpCon, registerMorpCon } from '../core.js';

const S = 0.85;
// digits are one open stroke of 7 points so 2 morphs into 3
const digit = (pts) => blob(pts.map(([x, y, k]) => (k === undefined ? [12 + (x - 12) * S, 12 + (y - 12) * S] : [12 + (x - 12) * S, 12 + (y - 12) * S, k])), { closed: false });
const two = digit([[9.3, 9.6], [12, 7.2], [14.7, 9.4], [13.2, 12.4], [9.3, 16.8, 0], [12.2, 16.8, 0], [15, 16.8, 0]]);
const three = digit([[9.3, 8.6], [12, 7.2], [14.4, 8.9], [12.2, 11.8], [14.8, 14.6], [12, 16.8], [9.3, 15.6]]);

const ticket = 'M 5 4 L 19 4 A 2 2 0 0 1 21 6 L 21 10 A 2 2 0 0 0 21 14 L 21 18 A 2 2 0 0 1 19 20 L 5 20 A 2 2 0 0 1 3 18 L 3 14 A 2 2 0 0 0 3 10 L 3 6 A 2 2 0 0 1 5 4 Z';

export default registerMorpCon(defineMorpCon({
  name: 'queue-number',
  title: 'Queue Ticket',
  category: 'type',
  tier: 'paid',
  tags: ['queue', 'ticket number', 'waiting', 'turn', 'line', 'service'],
  states: ['waiting', 'called'],
  duration: 540,
  parts: {
    ticket: { d: ticket },
    num: { d: two, called: { d: three } },
  },
  transitions: {
    'waiting>called': { ticket: { hop: 2.5, span: 1, ease: 'out' }, num: { span: 0.8, pop: -0.3 } },
    'called>waiting': { ticket: { hop: 1.5 }, num: { span: 0.8, pop: -0.3 } },
  },
}));
