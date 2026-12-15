/** @mc-source  Swipe: idle ↔ swiping — the finger slides right and the arrow above it stretches into a trail. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

// Pointing hand, index finger up (fingertip centre at 10, 10).
const HAND =
  'M 8 16 L 8 10 C 8 7.33 12 7.33 12 10 L 12 13 C 12 11.5 16 11.5 16 13 C 16 12 19.5 12 19.5 14 L 19.5 16 ' +
  'C 19.5 19.5 17 22 13.5 22 L 11.5 22 C 9.6 22 8.4 21.4 7.3 20.3 L 4.6 17.6 C 3.9 16.9 3.9 15.8 4.6 15.1 ' +
  'C 5.3 14.4 6.4 14.4 7.1 15.1 L 8 16 Z';
// shrink the hand a little and move it down so the arrow fits above
const fit = (d, s, dx, dy) =>
  d.replace(/(-?\d*\.?\d+) (-?\d*\.?\d+)/g, (_, x, y) => `${Math.round((12 + (x - 12) * s + dx) * 1000) / 1000} ${Math.round((12 + (y - 12) * s + dy) * 1000) / 1000}`);
const hand = fit(HAND, 0.85, 0.5, 1.8);

export default registerMorpCon(defineMorpCon({
  name: 'swipe',
  title: 'Swipe',
  category: 'cursors',
  tier: 'free',
  tags: ['swipe', 'gesture', 'slide', 'touch', 'mobile', 'flick'],
  states: ['idle', 'swiping'],
  duration: 560,
  parts: {
    hand: { d: hand, x: -1, swiping: { x: 2.5 } },
    trail: { d: line(7.5, 5, 13.5, 5), swiping: { d: line(3.5, 5, 18, 5) } },
    head: { d: poly([11, 2.5], [13.5, 5], [11, 7.5]), swiping: { d: poly([15.5, 2.5], [18, 5], [15.5, 7.5]) } },
  },
  transitions: {
    'idle>swiping': {
      hand: { span: 0.7, ease: 'inOut' },
      head: { span: 0.7, ease: 'inOut' },
      trail: { delay: 0.05, span: 0.75, ease: 'inOut' },
    },
    'swiping>idle': { hand: { span: 0.7 }, head: { span: 0.7 }, trail: { span: 0.7 } },
  },
}));
