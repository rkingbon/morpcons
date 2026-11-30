/** @mc-source  Microphone → Sound Wave — the mic's capsule, holder and stand fly apart into the bars of an audio waveform. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

// Mic capsule, 10 points clockwise from the top.
const capsule = [
  [12, 2.5], [14.4, 3.4], [15, 5.8, 0.5], [15, 10.2, 0.5], [14.4, 12.6], [12, 13.5],
  [9.6, 12.6], [9, 10.2, 0.5], [9, 5.8, 0.5], [9.6, 3.4],
];
// Flattened into the tall centre bar (a closed outline with no width reads as a rounded line).
const bar = (x, y0, y1) => capsule.map(([, y]) => [x, y0 + ((y - 2.5) / 11) * (y1 - y0)]);
const openBar = (x, y0, y1, n) => Array.from({ length: n }, (_, i) => [x, y0 + ((y1 - y0) * i) / (n - 1)]);

const bars = { c: [3, 21], l: [7, 17], r: [6, 18], ll: [10, 14], rr: [9.5, 14.5] };

export default registerMorpCon(defineMorpCon({
  name: 'mic-wave',
  title: 'Mic to Sound Wave',
  category: 'communication',
  tier: 'paid',
  tags: ['microphone', 'mic', 'sound wave', 'audio', 'voice', 'record', 'speaking', 'podcast', 'equalizer'],
  states: ['mic', 'speaking'],
  duration: 660,
  parts: {
    capsule: { d: blob(capsule), origin: [12, 12], speaking: { d: blob(bar(12, ...bars.c)) } },
    holderL: {
      d: blob([[6, 10], [6.8, 13], [9, 15.2], [12, 16]], { closed: false }), origin: [8, 12],
      speaking: { d: blob(openBar(8, ...bars.l, 4), { closed: false }) },
    },
    holderR: {
      d: blob([[18, 10], [17.2, 13], [15, 15.2], [12, 16]], { closed: false }), origin: [16, 12],
      speaking: { d: blob(openBar(16, ...bars.r, 4), { closed: false }) },
    },
    stand: { d: line(12, 16, 12, 20.5), origin: [4, 12], speaking: { d: line(4, bars.ll[0], 4, bars.ll[1]) } },
    base: { d: line(8.5, 20.5, 15.5, 20.5), origin: [20, 12], speaking: { d: line(20, bars.rr[0], 20, bars.rr[1]) } },
  },
  transitions: {
    'mic>speaking': {
      capsule: { span: 0.7, ease: 'spring' },
      holderL: { delay: 0.08, span: 0.7, ease: 'spring' },
      holderR: { delay: 0.08, span: 0.7, ease: 'spring' },
      stand: { delay: 0.16, span: 0.7, ease: 'spring' },
      base: { delay: 0.2, span: 0.7, ease: 'spring' },
    },
    'speaking>mic': {
      base: { span: 0.7, ease: 'inOut' },
      stand: { delay: 0.05, span: 0.7, ease: 'inOut' },
      holderL: { delay: 0.15, span: 0.7, ease: 'inOut' },
      holderR: { delay: 0.15, span: 0.7, ease: 'inOut' },
      capsule: { delay: 0.25, span: 0.7, ease: 'inOut' },
    },
  },
  loops: {
    speaking: (t) => {
      const s = (ph, a) => Math.sin(t / 170 + ph) * a;
      return {
        capsule: { scale: 1 + s(0, 0.08) },
        holderL: { scale: 1 + s(1.7, 0.12) },
        holderR: { scale: 1 + s(3.1, 0.12) },
        stand: { scale: 1 + s(4.2, 0.18) },
        base: { scale: 1 + s(5.5, 0.18) },
      };
    },
  },
}));
