/** @mc-source  Neon Sign: off ↔ on — a cursive word stroke flickers twice, then glows steady and throws off a few rays. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

// A cursive "hi" in one stroke.
const word = blob([
  [3.5, 17.5], [6, 12], [8, 5], [8.2, 4.2], [7.2, 9], [6.8, 16], [7.5, 13.2],
  [10, 11], [12.5, 12.8], [12.5, 17.5], [15, 15.8], [16.5, 12.5], [16.5, 17], [19, 18],
], { closed: false });

const FLICKS = [[240, 330], [430, 500]];
const flick = (t) => (FLICKS.some(([a, b]) => t >= a && t < b) ? 0.25 : 1);

export default registerMorpCon(defineMorpCon({
  name: 'neon-text',
  title: 'Neon Sign',
  category: 'type',
  tier: 'paid',
  tags: ['neon', 'sign', 'glow', 'night', 'open sign', 'lettering'],
  states: ['off', 'on'],
  duration: 700,
  parts: {
    word: { d: word, opacity: 0.35, on: { opacity: 1 } },
    dot: { d: line(16.5, 8.2, 16.5, 8.3), opacity: 0.35, on: { opacity: 1 } },
    r1: { d: line(19, 5, 21, 3), draw: 0, on: { draw: 1 } },
    r2: { d: line(21, 9, 22.2, 9), draw: 0, on: { draw: 1 } },
    r3: { d: line(3, 6, 2, 4.5), draw: 0, on: { draw: 1 } },
  },
  timing: {
    word: { span: 0.3 }, dot: { span: 0.3 },
  },
  transitions: {
    'off>on': {
      r1: { delay: 0.75, span: 0.25 }, r2: { delay: 0.8, span: 0.2 }, r3: { delay: 0.78, span: 0.22 },
    },
    'on>off': { r1: { span: 0.3 }, r2: { span: 0.3 }, r3: { span: 0.3 }, word: { delay: 0.2, span: 0.4 }, dot: { delay: 0.2, span: 0.4 } },
  },
  loops: {
    on: (t) => ({ word: { opacity: flick(t) }, dot: { opacity: flick(t) } }),
  },
}));
