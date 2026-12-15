/** @mc-source  Audio Description: off ↔ on — three sound arcs fan out from the right of the AD letters, one after another. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, line, poly } from '../shapes.js';

const C = [9, 12];
const wave = (r, i) => ({
  d: arc(C[0], C[1], r, -44 + i * 6, 44 - i * 6), origin: C, draw: 0, opacity: 0, on: { draw: 1, opacity: 1 },
});

export default registerMorpCon(defineMorpCon({
  name: 'audio-description',
  title: 'Audio Description',
  category: 'inclusive',
  tier: 'paid',
  tags: ['audio description', 'ad', 'blind', 'narration', 'video', 'described'],
  states: ['off', 'on'],
  duration: 560,
  parts: {
    a: { d: poly([2, 16], [4.25, 8], [6.5, 16]), off: { x: 5 }, on: { x: 0 } },
    bar: { d: line(3.1, 13.4, 5.4, 13.4), off: { x: 5 }, on: { x: 0 } },
    dee: { d: 'M 8.5 8 L 8.5 16 L 9 16 A 4 4 0 0 0 9 8 Z', off: { x: 5 }, on: { x: 0 } },
    w1: wave(6.5, 0),
    w2: wave(9.5, 1),
    w3: wave(12.5, 2),
  },
  transitions: {
    'off>on': {
      a: { span: 0.45 }, bar: { span: 0.45 }, dee: { span: 0.45 },
      w1: { delay: 0.25, span: 0.4, ease: 'out' }, w2: { delay: 0.4, span: 0.4, ease: 'out' }, w3: { delay: 0.55, span: 0.45, ease: 'out' },
    },
    'on>off': {
      w3: { span: 0.35 }, w2: { delay: 0.1, span: 0.35 }, w1: { delay: 0.2, span: 0.35 },
      a: { delay: 0.45, span: 0.55 }, bar: { delay: 0.45, span: 0.55 }, dee: { delay: 0.45, span: 0.55 },
    },
  },
}));
