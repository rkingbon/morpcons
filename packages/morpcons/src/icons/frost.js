/** @mc-source  Frost: clear ↔ frosted — the window glint fades and feathery ice crystals creep in from two corners of the pane. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

// a feathered crystal growing from a corner along the diagonal; sx/sy flip it into other corners
const crystal = (sx, sy) => {
  const P = (x, y) => `${12 + sx * (x - 12)} ${12 + sy * (y - 12)}`;
  return `M ${P(5.5, 5.5)} L ${P(10.5, 10.5)} M ${P(8, 8)} L ${P(8, 5.8)} M ${P(8, 8)} L ${P(5.8, 8)} M ${P(10, 10)} L ${P(10, 8.2)} M ${P(10, 10)} L ${P(8.2, 10)}`;
};

export default registerMorpCon(defineMorpCon({
  name: 'frost',
  title: 'Frost',
  category: 'sky',
  tier: 'paid',
  tags: ['frost', 'ice', 'freeze', 'cold', 'winter'],
  states: ['clear', 'frosted'],
  duration: 650,
  parts: {
    pane: { d: rect(3, 3, 18, 18, 2.5) },
    glint1: { d: line(13, 7, 17, 7), frosted: { draw: 0, opacity: 0 } },
    glint2: { d: line(15, 10, 17, 10), frosted: { draw: 0, opacity: 0 } },
    tl: { d: crystal(1, 1), draw: 0, frosted: { draw: 1 } },
    br: { d: crystal(-1, -1), draw: 0, frosted: { draw: 1 } },
  },
  transitions: {
    'clear>frosted': { glint1: { span: 0.35 }, glint2: { span: 0.3 }, tl: { delay: 0.2, span: 0.8, ease: 'out' }, br: { delay: 0.3, span: 0.7, ease: 'out' } },
    'frosted>clear': { tl: { span: 0.55 }, br: { span: 0.55 }, glint1: { delay: 0.45, span: 0.55, ease: 'out' }, glint2: { delay: 0.55, span: 0.45, ease: 'out' } },
  },
}));
