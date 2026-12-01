/** @mc-source  Steps: idle ↔ walking — the back footprint steps past the front one, then the feet keep stepping in turn. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, ellipsePts, line } from '../shapes.js';

const sole = (cx, cy) => blob(ellipsePts(cx, cy, 2.6, 4.3, 10).map(([x, y]) => [cx + (x - cx) * (y < cy ? 1.05 : 0.82), y]));
const heel = (cx, cy) => line(cx - 1.4, cy + 6.8, cx + 1.4, cy + 6.8);

const L = [7.5, 11.5];
const R = [16.5, 6.5];

export default registerMorpCon(defineMorpCon({
  name: 'footsteps',
  title: 'Steps',
  category: 'fitness',
  tier: 'free',
  tags: ['steps', 'pedometer', 'walk', 'footprints', 'count'],
  states: ['idle', 'walking'],
  duration: 560,
  parts: {
    soleL: { d: sole(...L), origin: L, rotate: -8, walking: { y: -5 } },
    heelL: { d: heel(...L), origin: L, rotate: -8, walking: { y: -5 } },
    soleR: { d: sole(...R), origin: R, rotate: 8, walking: { y: 5 } },
    heelR: { d: heel(...R), origin: R, rotate: 8, walking: { y: 5 } },
  },
  loops: {
    walking: (t) => {
      const a = 0.9 * Math.sin(t / 280);
      return { soleL: { y: -a }, heelL: { y: -a }, soleR: { y: a }, heelR: { y: a } };
    },
  },
  transitions: {
    'idle>walking': {
      soleL: { span: 0.6, ease: 'outBack', hop: 1 }, heelL: { span: 0.6, ease: 'outBack', hop: 1 },
      soleR: { delay: 0.35, span: 0.65, ease: 'outBack' }, heelR: { delay: 0.35, span: 0.65, ease: 'outBack' },
    },
    'walking>idle': {
      soleR: { span: 0.6 }, heelR: { span: 0.6 },
      soleL: { delay: 0.3, span: 0.7 }, heelL: { delay: 0.3, span: 0.7 },
    },
  },
}));
