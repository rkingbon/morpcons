/** @mc-source  Venn Diagram: apart ↔ overlapping — two circles slide together until they overlap and the shared lens shades in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const H = Math.sqrt(5.5 ** 2 - 2.5 ** 2);
const LENS = `M 12 ${12 - H} A 5.5 5.5 0 0 1 12 ${12 + H} A 5.5 5.5 0 0 1 12 ${12 - H} Z`;

export default registerMorpCon(defineMorpCon({
  name: 'venn',
  title: 'Venn Diagram',
  category: 'math',
  tier: 'paid',
  tags: ['venn', 'sets', 'union', 'intersection', 'overlap'],
  states: ['apart', 'overlapping'],
  duration: 680,
  parts: {
    left: { d: circle(6.5, 7.5, 4.5), overlapping: { d: circle(9.5, 12, 5.5) } },
    right: { d: circle(17.5, 16.5, 4.5), overlapping: { d: circle(14.5, 12, 5.5) } },
    lens: { d: LENS, origin: [12, 12], fill: 1, opacity: 0, scale: 0.2, overlapping: { opacity: 1, scale: 1 } },
  },
  timing: {
    left: { span: 0.6, ease: 'outBack' },
    right: { span: 0.6, ease: 'outBack' },
    lens: { delay: 0.45, span: 0.55, ease: 'out' },
  },
  transitions: {
    'overlapping>apart': { lens: { delay: 0, span: 0.3, ease: 'in' }, left: { delay: 0.2, span: 0.8 }, right: { delay: 0.2, span: 0.8 } },
  },
}));
