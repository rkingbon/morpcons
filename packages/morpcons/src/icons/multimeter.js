/** @mc-source  Multimeter: off ↔ reading — the selector knob clicks round, the needle swings across the scale and jitters on the reading. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line } from '../shapes.js';

const P = [12, 11]; // needle pivot at the bottom of the display
const K = [12, 16.5]; // selector knob

export default registerMorpCon(defineMorpCon({
  name: 'multimeter',
  title: 'Multimeter',
  category: 'workshop',
  tier: 'paid',
  tags: ['multimeter', 'voltage', 'test', 'electric'],
  states: ['off', 'reading'],
  duration: 560,
  parts: {
    body: { d: 'M 7.5 2.5 L 16.5 2.5 C 17.9 2.5 19 3.6 19 5 L 19 19 C 19 20.4 17.9 21.5 16.5 21.5 L 7.5 21.5 C 6.1 21.5 5 20.4 5 19 L 5 5 C 5 3.6 6.1 2.5 7.5 2.5 Z' },
    scale: { d: arc(P[0], P[1], 4.5, 215, 325) },
    needle: { d: line(P[0], P[1], P[0], P[1] - 4), origin: P, rotate: -50, reading: { rotate: 28 } },
    knob: { d: circle(K[0], K[1], 2.2) },
    pointer: { d: line(K[0], K[1], K[0], K[1] - 2.2), origin: K, rotate: -60, reading: { rotate: 30 } },
  },
  loops: {
    reading: (t) => ({ needle: { rotate: 3 * Math.sin(t / 90) * Math.sin(t / 370) } }),
  },
  transitions: {
    'off>reading': { pointer: { span: 0.35, ease: 'outBack' }, needle: { delay: 0.25, span: 0.75, ease: 'spring' } },
    'reading>off': { needle: { span: 0.7, ease: 'out' }, pointer: { delay: 0.5, span: 0.5, ease: 'outBack' } },
  },
}));
