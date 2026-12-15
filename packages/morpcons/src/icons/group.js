/** @mc-source  Group: ungrouped ↔ grouped — the two objects draw together and four corner brackets snap round them as one selection. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly, rect } from '../shapes.js';

// corner bracket at (x, y) with arms pointing along sx / sy
const corner = (x, y, sx, sy, l) => poly([x, y + sy * l], [x, y], [x + sx * l, y]);
const C = [
  [3, 3, 1, 1],
  [21, 3, -1, 1],
  [21, 21, -1, -1],
  [3, 21, 1, -1],
];
const brackets = {};
C.forEach(([x, y, sx, sy], i) => {
  // start tucked in towards the centre and short, finish on the box corner
  brackets[`c${i}`] = {
    d: corner(x + sx * 2.5, y + sy * 2.5, sx, sy, 2),
    opacity: 0,
    grouped: { d: corner(x, y, sx, sy, 4), opacity: 1 },
  };
});

export default registerMorpCon(defineMorpCon({
  name: 'group',
  title: 'Group',
  category: 'creative',
  tier: 'free',
  tags: ['group', 'objects', 'combine', 'select'],
  states: ['ungrouped', 'grouped'],
  duration: 560,
  parts: {
    dot: { d: circle(7.5, 8, 4), grouped: { d: circle(9.5, 9.5, 3.5) } },
    box: { d: rect(12.5, 12, 8, 8, 1.5), grouped: { d: rect(12, 12, 6.5, 6.5, 1.5) } },
    ...brackets,
  },
  transitions: {
    'ungrouped>grouped': {
      dot: { span: 0.6, ease: 'inOut' },
      box: { span: 0.6, ease: 'inOut' },
      ...Object.fromEntries(Object.keys(brackets).map((k, i) => [k, { delay: 0.4 + i * 0.04, span: 0.48, ease: 'outBack' }])),
    },
    'grouped>ungrouped': {
      ...Object.fromEntries(Object.keys(brackets).map((k) => [k, { span: 0.45, ease: 'in' }])),
      dot: { delay: 0.3, span: 0.7, ease: 'outBack' },
      box: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
  },
}));
