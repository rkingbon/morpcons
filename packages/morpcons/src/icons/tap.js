/** @mc-source  Tap: idle ↔ tapped — the finger presses down and a ring springs out around the fingertip. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc } from '../shapes.js';

// Pointing hand, index finger up (fingertip centre at 10, 10). Only M/L/C pairs, so it can be
// scaled and shifted by mapping every coordinate pair.
const HAND =
  'M 8 16 L 8 10 C 8 7.33 12 7.33 12 10 L 12 13 C 12 11.5 16 11.5 16 13 C 16 12 19.5 12 19.5 14 L 19.5 16 ' +
  'C 19.5 19.5 17 22 13.5 22 L 11.5 22 C 9.6 22 8.4 21.4 7.3 20.3 L 4.6 17.6 C 3.9 16.9 3.9 15.8 4.6 15.1 ' +
  'C 5.3 14.4 6.4 14.4 7.1 15.1 L 8 16 Z';

const PRESS = 0.8;

export default registerMorpCon(defineMorpCon({
  name: 'tap',
  title: 'Tap',
  category: 'cursors',
  tier: 'free',
  tags: ['tap', 'touch', 'finger', 'press', 'mobile', 'gesture'],
  states: ['idle', 'tapped'],
  duration: 520,
  revert: { tapped: 1400 },
  parts: {
    hand: { d: HAND, origin: [10, 22], tapped: { y: PRESS } },
    ring: { d: arc(10, 10 + PRESS, 3, 200, 340), opacity: 0, tapped: { d: arc(10, 10 + PRESS, 6, 200, 340), opacity: 1 } },
  },
  transitions: {
    'idle>tapped': { hand: { span: 0.35, ease: 'out' }, ring: { delay: 0.25, span: 0.75, ease: 'outBack' } },
    'tapped>idle': { ring: { span: 0.4 }, hand: { delay: 0.2, span: 0.6, ease: 'outBack' } },
  },
}));
