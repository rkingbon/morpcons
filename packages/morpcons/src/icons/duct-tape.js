/** @mc-source  Duct Tape: rolled ↔ torn — a strip pulls down off the roll and tears off with a ragged edge. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const R = [10.5, 9.5];
const RO = 6.5;
// the strip leaves the roll on its right side and hangs down; zigzag torn end at height b
const L = 13; // strip left edge
const Rx = R[0] + RO; // strip right edge (tangent to the roll)
const topL = R[1] + Math.sqrt(RO * RO - (L - R[0]) ** 2);
const strip = (b) => `M ${L} ${topL} L ${L} ${b} L ${L + 1} ${b + 1} L ${L + 2} ${b} L ${L + 3} ${b + 1} L ${Rx} ${b} L ${Rx} ${R[1]}`;

export default registerMorpCon(defineMorpCon({
  name: 'duct-tape',
  title: 'Duct Tape',
  category: 'workshop',
  tier: 'paid',
  tags: ['duct', 'tape', 'roll', 'fix', 'patch'],
  states: ['rolled', 'torn'],
  duration: 520,
  parts: {
    roll: { d: circle(R[0], R[1], RO) },
    core: { d: circle(R[0], R[1], 2.5) },
    strip: { d: strip(16.5), torn: { d: strip(20) } },
    tearA: { d: line(19.5, 19, 19.5, 19), opacity: 0, torn: { d: line(19.5, 19, 21, 18), opacity: 1 } },
    tearB: { d: line(19.5, 21, 19.5, 21), opacity: 0, torn: { d: line(19.5, 21, 21, 21.5), opacity: 1 } },
  },
  transitions: {
    'rolled>torn': {
      roll: { span: 0.6, wiggle: 12 },
      core: { span: 0.6, wiggle: 12 },
      strip: { span: 0.65, ease: 'outBack' },
      tearA: { delay: 0.6, span: 0.4, ease: 'out' },
      tearB: { delay: 0.65, span: 0.35, ease: 'out' },
    },
    'torn>rolled': { tearA: { span: 0.3 }, tearB: { span: 0.3 }, strip: { delay: 0.2, span: 0.8, ease: 'out' } },
  },
}));
