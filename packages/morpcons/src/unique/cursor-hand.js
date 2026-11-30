/** @mc-source  Arrow → Pointer — the arrow cursor's tip stretches into a pointing finger and its tail fills out into a hand. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob, line, resample } from '../shapes.js';

// Pointing hand: index finger up, three knuckles, thumb on the left. Clockwise from the fingertip.
const hand = [
  [10.5, 2.6], [12.5, 4.6], [12.5, 10.4, 0.2], [14.6, 9.6], [16.4, 11, 0.2], [18.4, 10.8],
  [19.8, 12.8], [19.4, 16.4], [17.4, 20], [13.6, 21.4], [10, 20.8], [6.6, 17.6],
  [4.2, 13.8], [5.4, 12.2], [7, 12.6], [8.5, 14.2, 0.2], [8.5, 4.6],
];
// Arrow cursor: tip at top-left, tail at bottom-right. 7 corners resampled to the hand's 17 points.
const arrow = align(resample([
  [5, 3, 0.1], [17.6, 13.2, 0.1], [12.2, 13.8, 0.1], [14.8, 19.6, 0.1], [12, 20.8, 0.1], [9.4, 15, 0.1], [5, 18.6, 0.1],
], hand.length), hand);

export default registerMorpCon(defineMorpCon({
  name: 'cursor-hand',
  title: 'Arrow to Pointer',
  category: 'tech',
  tier: 'paid',
  tags: ['cursor', 'pointer', 'hand', 'click', 'mouse', 'select', 'link', 'tap', 'hover'],
  states: ['arrow', 'pointer'],
  duration: 600,
  parts: {
    body: { d: blob(arrow), pointer: { d: blob(hand) } },
    tapL: { d: line(6.4, 4.4, 4.6, 3.2), draw: 0, pointer: { draw: 1 } },
    tapR: { d: line(14.6, 4.4, 16.4, 3.2), draw: 0, pointer: { draw: 1 } },
  },
  transitions: {
    'arrow>pointer': {
      body: { span: 0.8, ease: 'inOut' },
      tapL: { delay: 0.65, span: 0.35, ease: 'out' },
      tapR: { delay: 0.65, span: 0.35, ease: 'out' },
    },
    'pointer>arrow': {
      tapL: { span: 0.2 },
      tapR: { span: 0.2 },
      body: { delay: 0.1, span: 0.8, ease: 'inOut' },
    },
  },
}));
