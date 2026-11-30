/** @mc-source  Send → Sent — the plane flies off and a check lands. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, polygon } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'send',
  title: 'Send',
  category: 'messaging',
  tier: 'paid',
  tags: ['send', 'sent', 'paper plane', 'message', 'submit', 'email'],
  states: ['idle', 'sent'],
  revert: { sent: 1800 },
  duration: 640,
  parts: {
    plane: { d: polygon([21, 3], [14.5, 21], [11, 13], [3, 9.5]), origin: [12, 12], sent: { x: 12, y: -12, scale: 0.4, opacity: 0 } },
    fold: { d: line(21, 3, 11, 13), origin: [12, 12], sent: { x: 12, y: -12, scale: 0.4, opacity: 0 } },
    check: { d: poly([5, 12.5], [9.5, 17], [19, 7.5]), draw: 0, sent: { draw: 1 } },
  },
  transitions: {
    'idle>sent': {
      plane: { span: 0.55, ease: 'in' },
      fold: { span: 0.55, ease: 'in' },
      check: { delay: 0.45, span: 0.55, ease: 'out', pop: 0.14 },
    },
    'sent>idle': { check: { span: 0.35 }, plane: { delay: 0.25, span: 0.75, ease: 'outBack' }, fold: { delay: 0.25, span: 0.75, ease: 'outBack' } },
  },
}));
