/** @mc-source  Pill: idle → taken — the capsule splits into its two halves and a check draws between them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

// Drawn horizontally and turned 45°. `cut` is where each half's open end sits.
const left = (cut, r = 4) => `M ${cut} ${12 - r} L ${3.5 + r} ${12 - r} A ${r} ${r} 0 0 0 ${3.5 + r} ${12 + r} L ${cut} ${12 + r} Z`;
const right = (cut, r = 4) => `M ${cut} ${12 - r} L ${20.5 - r} ${12 - r} A ${r} ${r} 0 0 1 ${20.5 - r} ${12 + r} L ${cut} ${12 + r} Z`;
const k = Math.SQRT1_2; // push each half 1 along the capsule axis

export default registerMorpCon(defineMorpCon({
  name: 'pill',
  title: 'Pill',
  category: 'health',
  tier: 'free',
  tags: ['pill', 'capsule', 'medication', 'medicine', 'dose'],
  states: ['idle', 'taken'],
  duration: 560,
  revert: { taken: 1800 },
  parts: {
    left: { d: left(12), rotate: 45, taken: { d: left(7, 3), x: -k, y: -k } },
    right: { d: right(12), rotate: 45, taken: { d: right(17, 3), x: k, y: k } },
    check: { d: poly([9, 12.7], [11.4, 15.1], [16, 10.5]), draw: 0, taken: { draw: 1 } },
  },
  transitions: {
    'idle>taken': {
      left: { span: 0.6, ease: 'outBack' },
      right: { span: 0.6, ease: 'outBack' },
      check: { delay: 0.4, span: 0.6, ease: 'out', pop: 0.15 },
    },
    'taken>idle': { check: { span: 0.35 }, left: { delay: 0.25, span: 0.75 }, right: { delay: 0.25, span: 0.75 } },
  },
}));
