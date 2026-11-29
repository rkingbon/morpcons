/** @mc-source  Fullscreen off ↔ on — each corner bracket folds through itself to face the other way. */
import { defineMorpCon, registerMorpCon } from '../core.js';

// Top-left corner; the other three are the same path rotated about the center.
const out = 'M 3 8 L 3 5 Q 3 3 5 3 L 8 3';
const inward = 'M 3 8 L 6 8 Q 8 8 8 6 L 8 3';

const corners = {};
[0, 90, 180, 270].forEach((deg, i) => {
  corners[`c${i}`] = { d: out, rotate: deg, on: { d: inward } };
});

export default registerMorpCon(defineMorpCon({
  name: 'fullscreen',
  title: 'Fullscreen',
  category: 'navigation',
  tier: 'paid',
  tags: ['fullscreen', 'exit fullscreen', 'maximize', 'minimize', 'screen', 'video', 'corners'],
  states: ['off', 'on'],
  duration: 440,
  parts: corners,
  timing: Object.fromEntries(Object.keys(corners).map((k, i) => [k, { delay: i * 0.05, span: 0.85, ease: 'outBack' }])),
}));
