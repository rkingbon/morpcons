/** @mc-source  Bell badge: idle → new — the bell rings and an unread dot pops onto its shoulder. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const B = [18.5, 4.5];

export default registerMorpCon(defineMorpCon({
  name: 'bell-badge',
  title: 'Notification Badge',
  category: 'communication',
  tier: 'paid',
  tags: ['bell', 'notification', 'badge', 'unread', 'new', 'alert', 'inbox', 'dot'],
  states: ['idle', 'new'],
  duration: 640,
  parts: {
    halo: { role: 'mask', d: circle(B[0], B[1], 2.2), fill: 1, maskWidth: 1.8, origin: B, scale: 0, new: { scale: 1 } },
    bell: {
      d: 'M 6 16.5 L 6 11 A 6 6 0 0 1 18 11 L 18 16.5 L 19.5 18 L 4.5 18 Z',
      origin: [12, 4],
      mask: 'halo',
    },
    clapper: { d: 'M 10.2 21 A 2 2 0 0 0 13.8 21', origin: [12, 4] },
    badge: { d: circle(B[0], B[1], 2.2), fill: 1, origin: B, scale: 0, new: { scale: 1 } },
  },
  transitions: {
    'idle>new': {
      bell: { wiggle: 14 },
      clapper: { wiggle: 20 },
      halo: { delay: 0.35, span: 0.65, ease: 'outBack' },
      badge: { delay: 0.35, span: 0.65, ease: 'outBack' },
    },
    'new>idle': { halo: { span: 0.5 }, badge: { span: 0.5 } },
  },
}));
