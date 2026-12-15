/** @mc-source  Annotation Arrow: idle → drawn — the sketched arrow pulls its tail in and a label tag pops up where it starts. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly, rect } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
// tail → wavy hand-drawn curve → tip, as two cubic segments
const curve = (pts) =>
  `M ${f(pts[0][0])} ${f(pts[0][1])} C ${pts.slice(1, 4).flat().map(f).join(' ')} C ${pts.slice(4, 7).flat().map(f).join(' ')}`;
const TIP = [15.5, 8.5];

export default registerMorpCon(defineMorpCon({
  name: 'annotation-arrow',
  title: 'Annotation Arrow',
  category: 'pointers',
  tier: 'paid',
  tags: ['annotation', 'callout', 'arrow', 'note', 'point out', 'markup'],
  states: ['idle', 'drawn'],
  duration: 560,
  parts: {
    target: { d: circle(19.5, 4.5, 1.2), fill: 1, origin: [19.5, 4.5] },
    stroke: {
      d: curve([[4.5, 19.5], [3.5, 16], [5, 13], [8, 12.5], [11, 12], [12, 10], TIP]),
      drawn: { d: curve([[9, 14], [9, 13.5], [9.5, 13], [10.5, 12.5], [12.5, 11.5], [13.5, 10.5], TIP]) },
    },
    head: { d: poly([12, 8.5], TIP, [15.5, 12]) },
    tag: {
      d: rect(4, 17, 6, 3, 1.2),
      opacity: 0,
      drawn: { d: rect(3, 16, 9, 5, 1.5), opacity: 1 },
    },
  },
  transitions: {
    'idle>drawn': {
      stroke: { span: 0.6, ease: 'inOut' },
      tag: { delay: 0.4, span: 0.6, ease: 'outBack' },
      target: { delay: 0.5, span: 0.5, pop: 0.3 },
    },
    'drawn>idle': {
      tag: { span: 0.35, ease: 'in' },
      stroke: { delay: 0.3, span: 0.7, ease: 'inOut' },
    },
  },
}));
