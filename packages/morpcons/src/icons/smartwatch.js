/** @mc-source  Smartwatch: idle ↔ notified — the hands give way to a pulsing dot and the crown wiggles. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'smartwatch',
  title: 'Smartwatch',
  category: 'hardware',
  tier: 'free',
  tags: ['smartwatch', 'watch', 'wearable', 'wrist', 'notification', 'fitness'],
  states: ['idle', 'notified'],
  duration: 500,
  parts: {
    face: { d: rect(5.5, 6, 12, 12, 3) },
    straps: { d: 'M 8.5 6 L 9 2.5 L 14 2.5 L 14.5 6 M 8.5 18 L 9 21.5 L 14 21.5 L 14.5 18' },
    crown: { d: line(19.5, 10.5, 19.5, 13.5), origin: [18, 12] },
    hands: { d: poly([11.5, 9], [11.5, 12], [13.5, 13.5]), origin: [11.5, 12], notified: { opacity: 0, scale: 0.4 } },
    dot: { d: circle(11.5, 12, 2), fill: 1, origin: [11.5, 12], opacity: 0, scale: 0.3, notified: { opacity: 1, scale: 1 } },
  },
  transitions: {
    'idle>notified': {
      hands: { span: 0.4, ease: 'in' },
      dot: { delay: 0.3, span: 0.7, ease: 'outBack' },
      crown: { wiggle: 22 },
    },
    'notified>idle': { dot: { span: 0.45, ease: 'in' }, hands: { delay: 0.35, span: 0.65, ease: 'outBack' } },
  },
  loops: {
    notified: (t) => ({ dot: { scale: 1 + 0.12 * Math.max(0, Math.sin(t / 220)) } }),
  },
}));
