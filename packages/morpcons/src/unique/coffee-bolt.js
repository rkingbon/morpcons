/** @mc-source  Coffee → Energized: the steam drifts off and the mug snaps into a lightning bolt. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob } from '../shapes.js';

// Lightning bolt, clockwise from the left corner. 6 corners.
const bolt = [[4, 13.8, 0], [13, 2.5, 0], [12.2, 10.2, 0], [20, 10.2, 0], [11, 21.5, 0], [11.8, 13.8, 0]];
// Mug body: slightly tapered cup; each of its 6 points slides to the matching bolt corner
// (top edge rises into the bolt's upper arm, bottom corner sweeps out into the lower tip).
const mug = [[4.5, 9, 0], [10, 9, 0], [15.5, 9, 0], [15.3, 14.2, 0], [15, 19.5, 0], [5, 19.5, 0]];

const wisp = (x) => blob([[x, 6.6], [x + 1, 5], [x - 0.2, 3.6], [x + 0.6, 2.4]], { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'coffee-bolt',
  title: 'Coffee to Bolt',
  category: 'work',
  tier: 'paid',
  tags: ['coffee', 'mug', 'bolt', 'energy', 'lightning', 'boost', 'caffeine', 'power', 'productivity'],
  states: ['coffee', 'energized'],
  duration: 620,
  parts: {
    body: { d: blob(mug), energized: { d: blob(bolt) } },
    handle: { d: blob([[15.6, 11], [18.8, 11.2], [19, 15], [15.3, 16.6]], { closed: false }), energized: { draw: 0 } },
    steam1: { d: wisp(8), energized: { draw: 0, opacity: 0, y: -2 } },
    steam2: { d: wisp(12), energized: { draw: 0, opacity: 0, y: -2 } },
  },
  transitions: {
    'coffee>energized': {
      steam1: { span: 0.35 },
      steam2: { delay: 0.05, span: 0.35 },
      handle: { span: 0.3 },
      body: { delay: 0.2, span: 0.8, ease: 'spring', pop: 0.12 },
    },
    'energized>coffee': {
      body: { span: 0.65, ease: 'inOut' },
      handle: { delay: 0.45, span: 0.4 },
      steam1: { delay: 0.6, span: 0.4 },
      steam2: { delay: 0.65, span: 0.35 },
    },
  },
  loops: {
    coffee: (t) => ({
      steam1: { y: Math.sin(t / 420) * 0.4, opacity: 0.85 + Math.sin(t / 420) * 0.15 },
      steam2: { y: Math.sin(t / 420 + 2) * 0.4, opacity: 0.85 + Math.sin(t / 420 + 2) * 0.15 },
    }),
    energized: (t) => ({ body: { scale: 1 + Math.max(0, Math.sin(t / 180)) * 0.04 } }),
  },
}));
