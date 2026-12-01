/** @mc-source  Chili: mild ↔ hot — the pepper wobbles and heats up (fills), and two little flames flick up beside it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob } from '../shapes.js';

// Pepper curving from the stem (top right) to a pointed tip (bottom left).
const body = [[13.2, 8.2], [17.6, 9], [17.4, 13.2], [13.4, 17.6], [4, 20.5, 0], [9.6, 15.2], [12, 11]];
const flame = (x, y) => blob([[x, y - 2.6, 0], [x + 1.5, y + 0.2], [x, y + 1.6], [x - 1.5, y + 0.2]]);
const flick = (x, y) => ({ d: flame(x, y), scale: 0, opacity: 0, origin: [x, y + 1.6], hot: { scale: 1, opacity: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'chili',
  title: 'Chili',
  category: 'food',
  tier: 'paid',
  tags: ['chili', 'pepper', 'spicy', 'hot', 'jalapeno'],
  states: ['mild', 'hot'],
  duration: 600,
  parts: {
    body: { d: blob(body), origin: [15, 9], hot: { fill: 1 } },
    stem: { d: blob([[15.4, 8.4], [16.4, 5.6], [19, 3.6]], { closed: false }), origin: [15, 9] },
    flameA: flick(5.5, 11),
    flameB: flick(9.5, 6.5),
  },
  loops: {
    hot: (t) => ({
      flameA: { scale: 1 + Math.sin(t / 140) * 0.08 },
      flameB: { scale: 1 + Math.sin(t / 140 + 2) * 0.08 },
    }),
  },
  transitions: {
    'mild>hot': {
      body: { span: 1, wiggle: 9 },
      stem: { span: 1, wiggle: 9 },
      flameA: { delay: 0.35, span: 0.55, ease: 'outBack' },
      flameB: { delay: 0.45, span: 0.55, ease: 'outBack' },
    },
    'hot>mild': {
      flameA: { span: 0.4 },
      flameB: { span: 0.4 },
      body: { delay: 0.2, span: 0.8 },
    },
  },
}));
