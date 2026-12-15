/** @mc-source  Tear-off Calendar: idle ↔ flipped — the top day page lifts up over the binding and falls away, and the next day's number shows. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line, rect, resample } from '../shapes.js';

const N = 8;
const digit = (pts) => blob(resample(pts, N, false), { closed: false });
const L = 10.2, R = 13.8, T = 10, B = 16.5;
const ONE = digit([[10.6, 11.6, 0], [12.4, T, 0], [12.4, B, 0]]);
const TWO = digit([[L, 11.8, 1], [12, T, 1], [R, 11.9, 1], [L, B, 0], [R, B, 0]]);

export default registerMorpCon(defineMorpCon({
  name: 'calendar-flip',
  title: 'Tear-off Calendar',
  category: 'time',
  tier: 'paid',
  tags: ['day', 'tear off', 'date', 'new day', 'daily'],
  states: ['idle', 'flipped'],
  duration: 720,
  parts: {
    binding: { d: rect(4, 2.5, 16, 4.5, 1.5), fill: 1 },
    under: { d: rect(4, 7, 16, 12.5, 1.5) },
    stack: { d: line(6, 21.5, 18, 21.5) },
    sheet: { d: rect(4, 7, 16, 12.5, 1.5), origin: [12, 7], flipped: { d: rect(5, 1.5, 14, 2, 1), opacity: 0, rotate: -6 } },
    num: { d: ONE, flipped: { d: TWO } },
  },
  timing: {
    sheet: { span: 0.6, ease: 'in' },
    num: { delay: 0.45, span: 0.55, ease: 'outBack' },
  },
  transitions: {
    'flipped>idle': { sheet: { span: 0.6, ease: 'out' }, num: { delay: 0, span: 0.5, ease: 'inOut' } },
  },
}));
