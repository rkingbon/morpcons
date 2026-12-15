/** @mc-source  Flip Clock: idle ↔ flipping — a flap sweeps down each split digit card and the numbers roll over from 09 to 10. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, ellipsePts, line, rect, resample } from '../shapes.js';

const N = 10;
const T = 8, B = 16;
const digit = (pts) => blob(resample(pts, N, false), { closed: false });
const zero = (cx) => { const p = ellipsePts(cx, 12, 1.8, 4, N - 1); return blob([...p, p[0]], { closed: false }); };
const one = (cx) => digit([[cx - 1.5, 9.6, 0], [cx + 0.3, T, 0], [cx + 0.3, B, 0]]);
const nine = (cx) => digit([[cx + 1.8, 10, 1], [cx, 12.1, 1], [cx - 1.8, 10, 1], [cx, T, 1], [cx + 1.8, 10, 0], [cx + 1.8, 13.5, 1], [cx - 0.6, B, 1]]);
const LX = 6.75, RX = 17.25;
const flap = (x) => ({ d: line(x, 4, x + 9.5, 4), opacity: 0, flipping: { d: line(x, 20, x + 9.5, 20) } });

export default registerMorpCon(defineMorpCon({
  name: 'flip-clock',
  title: 'Flip Clock',
  category: 'time',
  tier: 'paid',
  tags: ['flip clock', 'digital', 'retro', 'split flap', 'time'],
  states: ['idle', 'flipping'],
  duration: 680,
  parts: {
    split: { role: 'mask', d: line(0, 12, 24, 12), maskWidth: 1.1 },
    cardL: { d: rect(2, 4, 9.5, 16, 2), mask: 'split' },
    cardR: { d: rect(12.5, 4, 9.5, 16, 2), mask: 'split' },
    flapL: flap(2),
    flapR: flap(12.5),
    digL: { d: zero(LX), mask: 'split', flipping: { d: one(LX) } },
    digR: { d: nine(RX), mask: 'split', flipping: { d: zero(RX) } },
  },
  timing: {
    flapL: { span: 0.7, ease: 'in', flash: 1 },
    flapR: { delay: 0.12, span: 0.7, ease: 'in', flash: 1 },
    digL: { delay: 0.35, span: 0.5, ease: 'out' },
    digR: { delay: 0.47, span: 0.5, ease: 'out' },
  },
}));
