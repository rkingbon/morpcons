/** @mc-source  Columns one → two → three — dividers slide in from the frame's edges. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const div = (x) => line(x, 3, x, 21);

export default registerMorpCon(defineMorpCon({
  name: 'columns',
  title: 'Columns',
  category: 'navigation',
  tier: 'paid',
  tags: ['columns', 'layout', 'grid', 'split', 'panes', 'one column', 'two columns', 'three columns'],
  states: ['one', 'two', 'three'],
  duration: 480,
  parts: {
    frame: { d: rect(3, 3, 18, 18, 2.5) },
    d1: { d: div(3), opacity: 0, two: { d: div(12), opacity: 1 }, three: { d: div(9), opacity: 1 } },
    d2: { d: div(21), opacity: 0, two: { d: div(21), opacity: 0 }, three: { d: div(15), opacity: 1 } },
  },
  timing: {
    d1: { ease: 'outBack' },
    d2: { ease: 'outBack' },
  },
  transitions: {
    'two>three': { d2: { delay: 0.08, span: 0.92, ease: 'outBack' } },
  },
}));
