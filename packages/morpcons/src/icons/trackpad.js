/** @mc-source  Trackpad: idle ↔ swiping — two finger dots slide across the pad together, leaving short trails. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'trackpad',
  title: 'Trackpad',
  category: 'hardware',
  tier: 'paid',
  tags: ['trackpad', 'touchpad', 'gesture', 'laptop', 'swipe', 'input'],
  states: ['idle', 'swiping'],
  duration: 560,
  parts: {
    pad: { d: rect(2.5, 4, 19, 16, 3) },
    dotA: { d: circle(9, 9.5, 1), fill: 1, swiping: { d: circle(16, 9.5, 1) } },
    dotB: { d: circle(9, 14.5, 1), fill: 1, swiping: { d: circle(16, 14.5, 1) } },
    trailA: { d: line(6.5, 9.5, 6.5, 9.5), opacity: 0, swiping: { d: line(7, 9.5, 12, 9.5), opacity: 0.45 } },
    trailB: { d: line(6.5, 14.5, 6.5, 14.5), opacity: 0, swiping: { d: line(7, 14.5, 12, 14.5), opacity: 0.45 } },
  },
  transitions: {
    'idle>swiping': {
      dotA: { span: 0.75, ease: 'inOut' },
      dotB: { delay: 0.05, span: 0.75, ease: 'inOut' },
      trailA: { delay: 0.1, span: 0.75, ease: 'inOut' },
      trailB: { delay: 0.15, span: 0.75, ease: 'inOut' },
    },
    'swiping>idle': { trailA: { span: 0.4 }, trailB: { span: 0.4 }, dotA: { delay: 0.2, span: 0.8 }, dotB: { delay: 0.2, span: 0.8 } },
  },
}));
