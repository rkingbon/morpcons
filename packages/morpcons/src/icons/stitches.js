/** @mc-source  Stitches: open → closed — the gash pulls shut into one line as cross stitches lace along it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

const edge = (dy) => blob([[3.5, 12], [8, 12 + dy], [16, 12 + dy], [20.5, 12]], { closed: false });
const xs = [6.5, 12, 17.5];
const stitches = {};
xs.forEach((x, i) => {
  stitches[`s${i}a`] = { d: line(x - 1.5, 9, x + 1.5, 15), draw: 0, closed: { draw: 1 } };
  stitches[`s${i}b`] = { d: line(x + 1.5, 9, x - 1.5, 15), draw: 0, closed: { draw: 1 } };
});

export default registerMorpCon(defineMorpCon({
  name: 'stitches',
  title: 'Stitches',
  category: 'health',
  tier: 'paid',
  tags: ['stitches', 'sutures', 'wound', 'surgery', 'heal'],
  states: ['open', 'closed'],
  duration: 640,
  parts: {
    top: { d: edge(-3.2), closed: { d: edge(0) } },
    bottom: { d: edge(3.2), closed: { d: edge(0) } },
    ...stitches,
  },
  transitions: {
    'open>closed': {
      top: { delay: 0.1, span: 0.8, ease: 'inOut' },
      bottom: { delay: 0.1, span: 0.8, ease: 'inOut' },
      ...Object.fromEntries(Object.keys(stitches).map((k, i) => [k, { delay: 0.05 + i * 0.12, span: 0.3, ease: 'out' }])),
    },
    'closed>open': {
      ...Object.fromEntries(Object.keys(stitches).map((k, i) => [k, { delay: (5 - i) * 0.06, span: 0.3 }])),
      top: { delay: 0.3, span: 0.7, ease: 'outBack' },
      bottom: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
  },
}));
