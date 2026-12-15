/** @mc-source  Unread Chat: read ↔ unread — an unread dot pops onto the bubble's top corner and cuts it away. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const bubble = 'M 21 15 A 2 2 0 0 1 19 17 L 7 17 L 3 21 L 3 5 A 2 2 0 0 1 5 3 L 19 3 A 2 2 0 0 1 21 5 Z';
const B = [19.5, 4.5];

export default registerMorpCon(defineMorpCon({
  name: 'chat-unread',
  title: 'Unread Chat',
  category: 'messaging',
  tier: 'paid',
  tags: ['unread', 'new message', 'chat', 'badge', 'notification', 'inbox'],
  states: ['read', 'unread'],
  duration: 480,
  parts: {
    halo: { role: 'mask', d: circle(B[0], B[1], 2.5), fill: 1, maskWidth: 1.8, origin: B, scale: 0, unread: { scale: 1 } },
    bubble: { d: bubble, origin: [12, 10], mask: 'halo' },
    top: { d: line(7.5, 8, 15, 8) },
    bottom: { d: line(7.5, 12, 12.5, 12) },
    badge: { d: circle(B[0], B[1], 2.5), fill: 1, origin: B, scale: 0, unread: { scale: 1 } },
  },
  transitions: {
    'read>unread': {
      halo: { span: 0.8, ease: 'outBack' },
      badge: { span: 0.8, ease: 'outBack' },
      bubble: { delay: 0.2, span: 0.8, pop: 0.05 },
    },
    'unread>read': { halo: { span: 0.6, ease: 'in' }, badge: { span: 0.6, ease: 'in' } },
  },
}));
