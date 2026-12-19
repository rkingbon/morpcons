/** @mc-source  Fast Forward: idle ↔ seeking — the double triangles fill in and keep sliding right in a staggered loop. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { polygon } from '../shapes.js';

const nudge = (t, lag) => 1.3 * (0.5 - 0.5 * Math.cos(((t / 520) - lag) * Math.PI * 2));

export default registerMorpCon(defineMorpCon({
  name: 'fast-forward',
  title: 'Fast Forward',
  category: 'audio-video',
  tier: 'free',
  tags: ['fast', 'forward', 'seek', 'speed'],
  states: ['idle', 'seeking'],
  duration: 460,
  parts: {
    a: { d: polygon([3, 6], [11, 12], [3, 18]), seeking: { fill: 1, x: -0.5 } },
    b: { d: polygon([12, 6], [20, 12], [12, 18]), seeking: { fill: 1, x: 0.5 } },
  },
  timing: { a: { span: 0.8, ease: 'outBack' }, b: { delay: 0.15, span: 0.85, ease: 'outBack' } },
  loops: {
    seeking: (t) => ({ a: { x: -0.5 + nudge(t, 0) }, b: { x: 0.5 + nudge(t, 0.18) } }),
  },
}));
