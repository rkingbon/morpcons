/** @mc-source  Long Press: idle ↔ pressed — the finger holds down while a ring around the fingertip fills clockwise. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc } from '../shapes.js';

// Pointing hand, index finger up (fingertip centre at 10, 10).
const HAND =
  'M 8 16 L 8 10 C 8 7.33 12 7.33 12 10 L 12 13 C 12 11.5 16 11.5 16 13 C 16 12 19.5 12 19.5 14 L 19.5 16 ' +
  'C 19.5 19.5 17 22 13.5 22 L 11.5 22 C 9.6 22 8.4 21.4 7.3 20.3 L 4.6 17.6 C 3.9 16.9 3.9 15.8 4.6 15.1 ' +
  'C 5.3 14.4 6.4 14.4 7.1 15.1 L 8 16 Z';

const PRESS = 0.6;

export default registerMorpCon(defineMorpCon({
  name: 'long-press',
  title: 'Long Press',
  category: 'cursors',
  tier: 'paid',
  tags: ['long press', 'hold', 'press and hold', 'touch', 'gesture', 'force'],
  states: ['idle', 'pressed'],
  duration: 650,
  parts: {
    // the hand cuts the lower half of the ring so it reads as going around the finger
    cut: { role: 'mask', d: HAND, fill: 1, maskWidth: 2.6, pressed: { y: PRESS } },
    ring: { d: arc(10, 10, 6, -90, 270), mask: 'cut', draw: 0.2, pressed: { draw: 1 } },
    hand: { d: HAND, origin: [10, 22], pressed: { y: PRESS } },
  },
  transitions: {
    'idle>pressed': { hand: { span: 0.25, ease: 'out' }, cut: { span: 0.25, ease: 'out' }, ring: { delay: 0.15, span: 0.85, ease: 'linear' } },
    'pressed>idle': { ring: { span: 0.6, ease: 'inOut' }, hand: { delay: 0.4, span: 0.6, ease: 'outBack' }, cut: { delay: 0.4, span: 0.6, ease: 'outBack' } },
  },
}));
