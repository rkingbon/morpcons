/** @mc-source  Matrix: empty ↔ filled — tall square brackets swing open and a 2×2 grid of dots pops in between them one by one. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

const dot = (x, y) => ({ d: circle(x, y, 1), fill: 1, origin: [x, y], opacity: 0, scale: 0.2, filled: { opacity: 1, scale: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'matrix',
  title: 'Matrix',
  category: 'math',
  tier: 'paid',
  tags: ['matrix', 'grid', 'linear algebra', 'brackets', 'array'],
  states: ['empty', 'filled'],
  duration: 680,
  parts: {
    lb: { d: poly([10, 4], [7, 4], [7, 20], [10, 20]), filled: { d: poly([6, 3], [3, 3], [3, 21], [6, 21]) } },
    rb: { d: poly([14, 4], [17, 4], [17, 20], [14, 20]), filled: { d: poly([18, 3], [21, 3], [21, 21], [18, 21]) } },
    a: dot(8.5, 8.5),
    b: dot(15.5, 8.5),
    c: dot(8.5, 15.5),
    e: dot(15.5, 15.5),
  },
  timing: {
    lb: { span: 0.55, ease: 'outBack' },
    rb: { span: 0.55, ease: 'outBack' },
    a: { delay: 0.3, span: 0.45, ease: 'outBack' },
    b: { delay: 0.4, span: 0.45, ease: 'outBack' },
    c: { delay: 0.5, span: 0.45, ease: 'outBack' },
    e: { delay: 0.6, span: 0.4, ease: 'outBack' },
  },
  transitions: {
    'filled>empty': {
      a: { delay: 0, span: 0.35, ease: 'in' }, b: { delay: 0, span: 0.35, ease: 'in' },
      c: { delay: 0, span: 0.35, ease: 'in' }, e: { delay: 0, span: 0.35, ease: 'in' },
      lb: { delay: 0.3, span: 0.7 }, rb: { delay: 0.3, span: 0.7 },
    },
  },
}));
