/** @mc-source  Milestone: idle ↔ reached — the pennant runs up the pole on the hilltop and a small burst flashes behind it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polar, polygon } from '../shapes.js';

const B = [12, 5.6];
const burst = [-155, -105, -55].map((a) => line(...polar(B[0], B[1], 2.3, a), ...polar(B[0], B[1], 4, a))).join(' ');

export default registerMorpCon(defineMorpCon({
  name: 'milestone',
  title: 'Milestone',
  category: 'community',
  tier: 'paid',
  tags: ['milestone', 'goal', 'achievement', 'anniversary', 'progress', 'reached'],
  states: ['idle', 'reached'],
  duration: 680,
  parts: {
    hill: { d: 'M 2.5 20.5 Q 12 11.5 21.5 20.5' },
    pole: { d: line(12, 16, 12, 6) },
    flag: { d: polygon([12, 6], [18.5, 8.5], [12, 11]), fill: 0, y: 4.2, reached: { y: 0, fill: 1 } },
    burst: { d: burst, origin: B, opacity: 0, scale: 0.4, reached: { opacity: 1, scale: 1 } },
  },
  timing: {
    flag: { span: 0.65, ease: 'outBack' },
    burst: { delay: 0.55, span: 0.45, ease: 'outBack' },
  },
  transitions: {
    'reached>idle': { burst: { delay: 0, span: 0.3, ease: 'inOut' }, flag: { delay: 0.2, span: 0.8, ease: 'inOut' } },
  },
}));
