/** @mc-source  Aim → Hit: the crosshair's ticks retract, its ring grows into a bullseye and an arrow thuds into the center. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'target-hit',
  title: 'Target to Hit',
  category: 'work',
  tier: 'paid',
  tags: ['target', 'aim', 'crosshair', 'bullseye', 'arrow', 'goal', 'hit', 'focus', 'success'],
  states: ['aim', 'hit'],
  duration: 640,
  parts: {
    ring: { d: circle(12, 12, 6.5), hit: { d: circle(12, 12, 9) } },
    inner: { d: circle(12, 12, 4.5), scale: 0, opacity: 0, hit: { scale: 1, opacity: 1 } },
    dot: { d: circle(12, 12, 0.9), fill: 1 },
    tickN: { d: line(12, 2.5, 12, 7), origin: [12, 2.5], hit: { scale: 0, opacity: 0 } },
    tickE: { d: line(21.5, 12, 17, 12), origin: [21.5, 12], hit: { scale: 0, opacity: 0 } },
    tickS: { d: line(12, 21.5, 12, 17), origin: [12, 21.5], hit: { scale: 0, opacity: 0 } },
    tickW: { d: line(2.5, 12, 7, 12), origin: [2.5, 12], hit: { scale: 0, opacity: 0 } },
    shaft: { d: line(12.8, 11.2, 19.8, 4.2), draw: 1, opacity: 0, x: 5, y: -5, hit: { opacity: 1, x: 0, y: 0 } },
    fletch: { d: poly([16.6, 4.2], [19.8, 4.2], [19.8, 7.4]), opacity: 0, x: 5, y: -5, hit: { opacity: 1, x: 0, y: 0 } },
  },
  transitions: {
    'aim>hit': {
      tickN: { span: 0.3 },
      tickE: { span: 0.3 },
      tickS: { span: 0.3 },
      tickW: { span: 0.3 },
      ring: { delay: 0.1, span: 0.5, ease: 'outBack' },
      inner: { delay: 0.2, span: 0.45, ease: 'outBack' },
      shaft: { delay: 0.45, span: 0.3, ease: 'in' },
      fletch: { delay: 0.45, span: 0.3, ease: 'in' },
      dot: { delay: 0.72, span: 0.28, pop: 0.6 },
    },
    'hit>aim': {
      shaft: { span: 0.35, ease: 'out' },
      fletch: { span: 0.35, ease: 'out' },
      inner: { delay: 0.15, span: 0.4 },
      ring: { delay: 0.2, span: 0.5 },
      tickN: { delay: 0.5, span: 0.5, ease: 'outBack' },
      tickE: { delay: 0.5, span: 0.5, ease: 'outBack' },
      tickS: { delay: 0.5, span: 0.5, ease: 'outBack' },
      tickW: { delay: 0.5, span: 0.5, ease: 'outBack' },
    },
  },
}));
