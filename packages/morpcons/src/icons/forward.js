/** @mc-source  Forward → Sent — the arrow slides off to the right and a check lands. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'forward',
  title: 'Forward',
  category: 'actions',
  tier: 'paid',
  tags: ['forward', 'share', 'pass on', 'redirect', 'email', 'sent', 'done'],
  states: ['idle', 'sent'],
  revert: { sent: 1800 },
  duration: 600,
  parts: {
    curve: { d: 'M 4 18 L 4 16 A 4 4 0 0 1 8 12 L 20 12', sent: { x: 10, opacity: 0, draw: 0.4 } },
    head: { d: poly([15, 7], [20, 12], [15, 17]), sent: { x: 8, opacity: 0 } },
    check: { d: poly([5, 12.5], [9.5, 17], [19, 7.5]), draw: 0, sent: { draw: 1 } },
  },
  transitions: {
    'idle>sent': {
      curve: { span: 0.5, ease: 'in' },
      head: { span: 0.5, ease: 'in' },
      check: { delay: 0.45, span: 0.55, ease: 'out', pop: 0.14 },
    },
    'sent>idle': {
      check: { span: 0.35 },
      curve: { delay: 0.25, span: 0.75, ease: 'out' },
      head: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
  },
}));
