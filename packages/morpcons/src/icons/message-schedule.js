/** @mc-source  Schedule Message: idle ↔ scheduled — a small clock slides onto the bubble's corner and its hand ticks round. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

const bubble = 'M 21 15 A 2 2 0 0 1 19 17 L 7 17 L 3 21 L 3 5 A 2 2 0 0 1 5 3 L 19 3 A 2 2 0 0 1 21 5 Z';
const C = [17.5, 17.5];

export default registerMorpCon(defineMorpCon({
  name: 'message-schedule',
  title: 'Schedule Message',
  category: 'messaging',
  tier: 'paid',
  tags: ['schedule message', 'send later', 'timed', 'delay', 'chat', 'calendar'],
  states: ['idle', 'scheduled'],
  duration: 600,
  parts: {
    halo: { role: 'mask', d: circle(C[0], C[1], 4.5), fill: 1, maskWidth: 1.8, origin: C, x: 5, scheduled: { x: 0 } },
    bubble: { d: bubble, origin: [12, 10], mask: 'halo' },
    top: { d: line(7, 8, 17, 8) },
    bottom: { d: line(7, 12, 14, 12), scheduled: { d: line(7, 12, 11, 12) } },
    clock: { d: circle(C[0], C[1], 4.5), origin: C, x: 5, opacity: 0, scheduled: { x: 0, opacity: 1 } },
    hands: { d: poly([C[0], C[1] - 2.5], C, [C[0] + 1.75, C[1] + 1]), origin: C, x: 5, opacity: 0, rotate: -270, scheduled: { x: 0, opacity: 1, rotate: 0 } },
  },
  transitions: {
    'idle>scheduled': {
      bottom: { span: 0.5 },
      halo: { delay: 0.1, span: 0.6, ease: 'out' },
      clock: { delay: 0.1, span: 0.6, ease: 'out' },
      hands: { delay: 0.1, span: 0.9, ease: 'out' },
    },
    'scheduled>idle': {
      halo: { span: 0.6, ease: 'in' },
      clock: { span: 0.6, ease: 'in' },
      hands: { span: 0.6, ease: 'in' },
      bottom: { delay: 0.4, span: 0.6 },
    },
  },
}));
