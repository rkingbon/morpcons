/** @mc-source  Candle: unlit ↔ lit — a teardrop flame grows up out of the wick and sways gently. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line, rect } from '../shapes.js';

const W = [12, 8.2];
const flame = blob([[12, 2.3, 0], [13.9, 5.4], [12, 7.6], [10.1, 5.4]]);
const spark = blob([[12, 7.6, 0], [12.4, 7.9], [12, 8.2], [11.6, 7.9]]);

export default registerMorpCon(defineMorpCon({
  name: 'candle',
  title: 'Candle',
  category: 'household',
  tier: 'paid',
  tags: ['candle', 'flame', 'light', 'cozy', 'relax'],
  states: ['unlit', 'lit'],
  duration: 560,
  parts: {
    body: { d: rect(8.5, 11, 7, 10.5, 1.5) },
    wick: { d: line(12, 11, 12, 9) },
    flame: { d: spark, origin: W, opacity: 0, lit: { d: flame, opacity: 1 } },
  },
  loops: {
    lit: (t) => ({ flame: { rotate: 4 * Math.sin(t / 260), scale: 1 + 0.05 * Math.sin(t / 130) } }),
  },
  transitions: {
    'unlit>lit': { flame: { span: 0.85, ease: 'outBack' } },
    'lit>unlit': { flame: { span: 0.55, ease: 'in' } },
  },
}));
