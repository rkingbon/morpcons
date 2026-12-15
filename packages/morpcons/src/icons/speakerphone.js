/** @mc-source  Speakerphone: off ↔ on — the mute cross unfolds into the middle sound arc while the outer arc grows out after it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc } from '../shapes.js';

const handset =
  'M 22 16.92 L 22 19.92 A 2 2 0 0 1 19.82 21.92 A 19.79 19.79 0 0 1 11.19 18.85 A 19.5 19.5 0 0 1 5.19 12.85 A 19.79 19.79 0 0 1 2.12 4.18 A 2 2 0 0 1 4.11 2 L 7.11 2 A 2 2 0 0 1 9.11 3.72 A 12.84 12.84 0 0 0 9.81 6.53 A 2 2 0 0 1 9.36 8.64 L 8.09 9.91 A 16 16 0 0 0 14.09 15.91 L 15.36 14.64 A 2 2 0 0 1 17.47 14.19 A 12.84 12.84 0 0 0 20.28 14.89 A 2 2 0 0 1 22 16.92 Z';

// A straight line written as a cubic, so it can bend into a quarter arc.
const cub = (x0, y0, x1, y1) => `M ${x0} ${y0} C ${x0 + (x1 - x0) / 3} ${y0 + (y1 - y0) / 3} ${x0 + (2 * (x1 - x0)) / 3} ${y0 + (2 * (y1 - y0)) / 3} ${x1} ${y1}`;
const midArc = 'M 13 5 C 16.314 5 19 7.686 19 11';

export default registerMorpCon(defineMorpCon({
  name: 'speakerphone',
  title: 'Speakerphone',
  category: 'messaging',
  tier: 'paid',
  tags: ['speakerphone', 'loudspeaker', 'hands free', 'speaker', 'phone', 'call audio'],
  states: ['off', 'on'],
  duration: 560,
  parts: {
    handset: { d: handset },
    crossA: { d: cub(15.5, 3.5, 21, 9), on: { d: midArc } },
    crossB: { d: cub(21, 3.5, 15.5, 9), origin: [18.25, 6.25], on: { scale: 0, opacity: 0 } },
    far: { d: arc(13, 11, 9.5, -90, 0), draw: 0, on: { draw: 1 } },
  },
  transitions: {
    'off>on': {
      crossB: { span: 0.4, ease: 'in' },
      crossA: { span: 0.6, ease: 'outBack' },
      far: { delay: 0.3, span: 0.6, ease: 'out' },
    },
    'on>off': {
      far: { span: 0.35 },
      crossA: { delay: 0.15, span: 0.7 },
      crossB: { delay: 0.45, span: 0.55, ease: 'outBack' },
    },
  },
  loops: {
    on: (t) => ({
      crossA: { opacity: 0.6 + 0.4 * Math.cos(t / 220) },
      far: { opacity: 0.6 + 0.4 * Math.cos(t / 220 - 1.8) },
    }),
  },
}));
