/** @mc-source  Direct Message: idle → sent — the person in the bubble folds into a check as the bubble hops off. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

const bubble = 'M 21 15 A 2 2 0 0 1 19 17 L 7 17 L 3 21 L 3 5 A 2 2 0 0 1 5 3 L 19 3 A 2 2 0 0 1 21 5 Z';

export default registerMorpCon(defineMorpCon({
  name: 'direct-message',
  title: 'Direct Message',
  category: 'messaging',
  tier: 'paid',
  tags: ['direct message', 'dm', 'private message', 'pm', 'inbox', 'chat'],
  states: ['idle', 'sent'],
  revert: { sent: 1600 },
  duration: 520,
  parts: {
    bubble: { d: bubble, origin: [12, 10] },
    head: { d: circle(12, 8, 2.25), origin: [12, 8], sent: { scale: 0, opacity: 0 } },
    shoulders: { d: 'M 8 14 A 4 3.5 0 0 1 16 14', origin: [12, 13], sent: { scale: 0.4, opacity: 0 } },
    check: { d: poly([8, 10.2], [11, 13.2], [16.5, 7.2]), draw: 0, sent: { draw: 1 } },
  },
  transitions: {
    'idle>sent': {
      head: { span: 0.4, ease: 'in' },
      shoulders: { span: 0.4, ease: 'in' },
      check: { delay: 0.3, span: 0.7, ease: 'out' },
      bubble: { delay: 0.25, span: 0.75, hop: 1.5 },
    },
    'sent>idle': {
      check: { span: 0.4 },
      head: { delay: 0.3, span: 0.7, ease: 'outBack' },
      shoulders: { delay: 0.25, span: 0.75, ease: 'outBack' },
    },
  },
}));
