/** @mc-source  Topology: collapsed ↔ expanded — the side children slide out from under the middle one as the branch bar spreads. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const Y = 19, R = 2.5;

export default registerMorpCon(defineMorpCon({
  name: 'topology',
  title: 'Topology',
  category: 'networks',
  tier: 'paid',
  tags: ['topology', 'tree', 'network map', 'hierarchy', 'infrastructure', 'nodes'],
  states: ['collapsed', 'expanded'],
  duration: 560,
  parts: {
    root: { d: circle(12, 5, R) },
    stem: { d: line(12, 7.5, 12, Y - R) },
    // branch bar: folded flat onto the stem when collapsed
    branch: {
      d: 'M 12 16.5 L 12 12 L 12 12 L 12 16.5',
      expanded: { d: `M 4.5 ${Y - R} L 4.5 12 L 19.5 12 L 19.5 ${Y - R}` },
    },
    left: { d: circle(12, Y, R), opacity: 0, expanded: { d: circle(4.5, Y, R), opacity: 1 } },
    right: { d: circle(12, Y, R), opacity: 0, expanded: { d: circle(19.5, Y, R), opacity: 1 } },
    // filled while it hides its siblings, open once they are out
    mid: { d: circle(12, Y, R), fill: 1, expanded: { fill: 0 } },
  },
  transitions: {
    'collapsed>expanded': {
      branch: { span: 0.7, ease: 'out' },
      left: { delay: 0.1, span: 0.7, ease: 'outBack' },
      right: { delay: 0.1, span: 0.7, ease: 'outBack' },
      root: { pop: 0.15, span: 0.5 },
    },
    'expanded>collapsed': {
      left: { span: 0.7, ease: 'inOut' }, right: { span: 0.7, ease: 'inOut' },
      branch: { span: 0.7, ease: 'inOut' },
    },
  },
}));
