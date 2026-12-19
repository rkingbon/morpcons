/** @mc-source  TV: off ↔ on — the screen lights up inside the set and the rabbit-ear antennas wiggle. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const A = [12, 7.5];
const S = [12, 14.25];

export default registerMorpCon(defineMorpCon({
  name: 'tv',
  title: 'TV',
  category: 'audio-video',
  tier: 'free',
  tags: ['tv', 'television', 'watch', 'screen'],
  states: ['off', 'on'],
  duration: 520,
  parts: {
    body: { d: rect(2.5, 7.5, 19, 13.5, 2.5) },
    antL: { d: line(A[0], A[1], 7.5, 2.5), origin: A },
    antR: { d: line(A[0], A[1], 16.5, 2.5), origin: A },
    screen: { d: rect(5.5, 10.5, 13, 7.5, 1.5), origin: S, opacity: 0, scale: 0.2, on: { opacity: 1, scale: 1, fill: 0.3 } },
  },
  timing: { screen: { span: 0.7, ease: 'outBack' } },
  transitions: { 'off>on': { antL: { span: 0.5, pop: 0.1 }, antR: { delay: 0.1, span: 0.5, pop: 0.1 } } },
  loops: {
    on: (t) => {
      const w = Math.sin(t / 220) * 6;
      return { antL: { rotate: w }, antR: { rotate: -w } };
    },
  },
}));
