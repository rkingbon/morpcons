/** @mc-source  Instant Camera: idle ↔ printed — a print slides out of the bottom slot, then its picture develops. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'instant-camera',
  title: 'Instant Camera',
  category: 'camera',
  tier: 'paid',
  tags: ['instant', 'camera', 'polaroid', 'print'],
  states: ['idle', 'printed'],
  duration: 900,
  parts: {
    body: { d: rect(3, 3, 18, 11.5, 2.5) },
    lens: { d: circle(12, 8.75, 2.9) },
    flash: { d: rect(16.5, 5.5, 2, 1.5, 0.5) },
    print: { d: rect(6.5, 14.5, 11, 0.01, 0), opacity: 0, printed: { d: rect(6.5, 14.5, 11, 7, 0), opacity: 1 } },
    picture: { d: rect(8.5, 16, 7, 3, 0.4), fill: 0, opacity: 0, printed: { fill: 1, opacity: 0.85 } },
  },
  timing: { print: { span: 0.55, ease: 'out' }, picture: { delay: 0.55, span: 0.45 } },
  transitions: {
    'idle>printed': { body: { span: 0.3, hop: -0.8 } },
    'printed>idle': { picture: { delay: 0, span: 0.3 }, print: { delay: 0.25, span: 0.6, ease: 'in' } },
  },
}));
