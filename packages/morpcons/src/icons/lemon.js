/** @mc-source  Lemon: whole ↔ squeezed — the lemon becomes a half that squashes flat, segment lines show and two drops fall. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

// Whole lemon lying on its side with pointed ends: 8 points clockwise from the left tip.
const whole = [[2.5, 11, 0], [6.3, 7.1], [12, 5.5], [17.7, 7.1], [21.5, 11, 0], [17.7, 14.9], [12, 16.5], [6.3, 14.9]];
// Squashed half: flat cut face down, low dome on top. Same 8 points.
const half = [[3.5, 14, 0], [5.5, 10.2], [12, 8.5], [18.5, 10.2], [20.5, 14, 0], [16, 14], [12, 14], [8, 14]];
const drop = (x, y) => blob([[x, y - 1.8, 0], [x + 1.3, y + 0.6], [x, y + 1.8], [x - 1.3, y + 0.6]]);

export default registerMorpCon(defineMorpCon({
  name: 'lemon',
  title: 'Lemon',
  category: 'food',
  tier: 'paid',
  tags: ['lemon', 'citrus', 'sour', 'fruit', 'lime'],
  states: ['whole', 'squeezed'],
  duration: 620,
  parts: {
    body: { d: blob(whole), squeezed: { d: blob(half) } },
    segA: { d: line(12, 13.5, 8.5, 11), draw: 0, squeezed: { draw: 1 } },
    segB: { d: line(12, 13.5, 12, 10.5), draw: 0, squeezed: { draw: 1 } },
    segC: { d: line(12, 13.5, 15.5, 11), draw: 0, squeezed: { draw: 1 } },
    dropA: { d: drop(9.5, 18.5), opacity: 0, y: -3, squeezed: { opacity: 1, y: 0 } },
    dropB: { d: drop(14.5, 19.5), opacity: 0, y: -4, squeezed: { opacity: 1, y: 0 } },
  },
  transitions: {
    'whole>squeezed': {
      body: { span: 0.55, ease: 'spring' },
      segA: { delay: 0.3, span: 0.4 },
      segB: { delay: 0.35, span: 0.4 },
      segC: { delay: 0.4, span: 0.4 },
      dropA: { delay: 0.45, span: 0.55, ease: 'in' },
      dropB: { delay: 0.6, span: 0.4, ease: 'in' },
    },
    'squeezed>whole': {
      dropA: { span: 0.3 },
      dropB: { span: 0.3 },
      segA: { span: 0.3 },
      segB: { span: 0.3 },
      segC: { span: 0.3 },
      body: { delay: 0.2, span: 0.8, ease: 'outBack' },
    },
  },
}));
