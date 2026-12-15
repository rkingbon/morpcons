/** @mc-source  Call On Hold: active ↔ on-hold — the sound arcs fade out and a pause sign slides up beside the handset. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const handset =
  'M 22 16.92 L 22 19.92 A 2 2 0 0 1 19.82 21.92 A 19.79 19.79 0 0 1 11.19 18.85 A 19.5 19.5 0 0 1 5.19 12.85 A 19.79 19.79 0 0 1 2.12 4.18 A 2 2 0 0 1 4.11 2 L 7.11 2 A 2 2 0 0 1 9.11 3.72 A 12.84 12.84 0 0 0 9.81 6.53 A 2 2 0 0 1 9.36 8.64 L 8.09 9.91 A 16 16 0 0 0 14.09 15.91 L 15.36 14.64 A 2 2 0 0 1 17.47 14.19 A 12.84 12.84 0 0 0 20.28 14.89 A 2 2 0 0 1 22 16.92 Z';

export default registerMorpCon(defineMorpCon({
  name: 'call-hold',
  title: 'Call On Hold',
  category: 'messaging',
  tier: 'free',
  tags: ['on hold', 'hold call', 'pause', 'phone', 'waiting', 'call'],
  states: ['active', 'on-hold'],
  duration: 520,
  parts: {
    handset: { d: handset },
    near: { d: 'M 14.05 6 A 5 5 0 0 1 18 9.95', 'on-hold': { draw: 0 } },
    far: { d: 'M 14.05 2 A 9 9 0 0 1 22 9.94', 'on-hold': { draw: 0 } },
    barL: { d: line(15.5, 3, 15.5, 9.5), opacity: 0, y: 3, 'on-hold': { opacity: 1, y: 0 } },
    barR: { d: line(20.5, 3, 20.5, 9.5), opacity: 0, y: 3, 'on-hold': { opacity: 1, y: 0 } },
  },
  transitions: {
    'active>on-hold': {
      far: { span: 0.4 }, near: { delay: 0.1, span: 0.4 },
      barL: { delay: 0.35, span: 0.65, ease: 'outBack' }, barR: { delay: 0.45, span: 0.55, ease: 'outBack' },
    },
    'on-hold>active': {
      barL: { span: 0.4 }, barR: { span: 0.4 },
      near: { delay: 0.3, span: 0.5, ease: 'out' }, far: { delay: 0.45, span: 0.55, ease: 'out' },
    },
  },
  loops: {
    'on-hold': (t) => {
      const o = 0.75 + 0.25 * Math.cos(t / 320);
      return { barL: { opacity: o }, barR: { opacity: o } };
    },
  },
}));
