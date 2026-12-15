/** @mc-source  Audio Balance: left ↔ center ↔ right — the knob glides along the L–R track and the sound waves on each side swell or shrink to match. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line } from '../shapes.js';

const C = [12, 8];
const KY = 18;
const x = { left: 5.5, center: 12, right: 18.5 };
// waves: draw 1 = loud, small = quiet
const W = (l1, l2, r1, r2) => ({ L1: l1, L2: l2, R1: r1, R2: r2 });
const level = { left: W(1, 1, 1, 0), center: W(1, 1, 1, 1), right: W(1, 0, 1, 1) };
const wave = (k, r, a0, a1) => ({
  d: arc(C[0], C[1], r, a0, a1),
  origin: C,
  opacity: level.left[k], scale: 1,
  center: { opacity: level.center[k] },
  right: { opacity: level.right[k] },
});

export default registerMorpCon(defineMorpCon({
  name: 'audio-balance',
  title: 'Audio Balance',
  category: 'inclusive',
  tier: 'paid',
  tags: ['balance', 'audio balance', 'left right', 'hearing', 'stereo', 'settings'],
  states: ['left', 'center', 'right'],
  duration: 520,
  parts: {
    L1: wave('L1', 3.5, 140, 220),
    L2: wave('L2', 7, 145, 215),
    R1: wave('R1', 3.5, -40, 40),
    R2: wave('R2', 7, -35, 35),
    track: { d: line(3, KY, 21, KY) },
    knob: { d: circle(x.left, KY, 2.5), fill: 1, center: { d: circle(x.center, KY, 2.5) }, right: { d: circle(x.right, KY, 2.5) } },
  },
  timing: { knob: { ease: 'outBack' }, L2: { delay: 0.25, span: 0.75 }, R2: { delay: 0.25, span: 0.75 } },
}));
