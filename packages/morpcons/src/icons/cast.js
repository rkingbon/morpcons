/** @mc-source  Cast: idle ↔ casting — the screen fills from the corner and the waves pulse outward. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle } from '../shapes.js';

const frame = 'M 2 8 L 2 6 A 2 2 0 0 1 4 4 L 20 4 A 2 2 0 0 1 22 6 L 22 18 A 2 2 0 0 1 20 20 L 14 20';
// inner panel, its lower-left edge follows a circle around the cast corner (2, 20)
const panel = 'M 7 8 L 18 8 L 18 16 L 14.37 16 A 13 13 0 0 0 7 8 Z';
const waves = ['dot', 'w1', 'w2'];

export default registerMorpCon(defineMorpCon({
  name: 'cast',
  title: 'Cast',
  category: 'networks',
  tier: 'paid',
  tags: ['cast', 'chromecast', 'airplay', 'stream', 'tv', 'mirror', 'casting', 'screen'],
  states: ['idle', 'casting'],
  duration: 520,
  parts: {
    frame: { d: frame },
    panel: { d: panel, origin: [2, 20], fill: 1, opacity: 0, scale: 0.5, casting: { opacity: 1, scale: 1 } },
    dot: { d: circle(2.5, 19.5, 0.5), fill: 1, origin: [2.5, 19.5] },
    w1: { d: arc(2, 20, 4.5, 270, 360), origin: [2, 20] },
    w2: { d: arc(2, 20, 9, 270, 360), origin: [2, 20] },
  },
  loops: {
    casting: (t) => {
      const out = {};
      waves.forEach((k, i) => {
        const v = Math.pow(0.5 + 0.5 * Math.cos(2 * Math.PI * (t / 1300 - i * 0.22)), 2);
        out[k] = { opacity: 0.35 + 0.65 * v };
      });
      return out;
    },
  },
  transitions: {
    'idle>casting': {
      dot: { span: 0.4, pop: 0.3 },
      w1: { delay: 0.12, span: 0.45, pop: 0.12 },
      w2: { delay: 0.24, span: 0.45, pop: 0.1 },
      panel: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
    'casting>idle': { panel: { span: 0.6, ease: 'in' } },
  },
}));
