/** @mc-source  Reminder: idle ↔ set — the plus badge on the small bell turns into a check as the bell rings. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const B = [17.5, 16.5];
const ring = { origin: [9.5, 4.5] };

export default registerMorpCon(defineMorpCon({
  name: 'reminder',
  title: 'Reminder',
  category: 'alerts',
  tier: 'paid',
  tags: ['reminder', 'remind me', 'alert', 'set reminder', 'todo', 'notify'],
  states: ['idle', 'set'],
  duration: 620,
  parts: {
    m: { role: 'mask', d: circle(B[0], B[1], 4.5), fill: 1, maskWidth: 2.4, origin: B },
    bell: { d: 'M 4.5 14 L 4.5 9.5 A 5 5 0 0 1 14.5 9.5 L 14.5 14 L 16 15.5 L 3 15.5 Z', mask: 'm', ...ring },
    clapper: { d: 'M 8 18.5 A 1.8 1.8 0 0 0 11 18.5', mask: 'm', ...ring },
    badge: { d: circle(B[0], B[1], 4.5), origin: B },
    mark: {
      d: 'M 17.5 14.4 L 17.5 18.6 M 15.4 16.5 L 19.6 16.5',
      origin: B,
      set: { d: 'M 15.4 16.7 L 16.9 18.1 M 16.9 18.1 L 19.6 15.1' },
    },
  },
  timing: { mark: { span: 0.7, ease: 'outBack' } },
  transitions: {
    'idle>set': { bell: { wiggle: 16 }, clapper: { wiggle: 22 }, badge: { pop: 0.15 }, m: { pop: 0.15 }, mark: { span: 0.7, ease: 'outBack', pop: 0.15 } },
  },
}));
