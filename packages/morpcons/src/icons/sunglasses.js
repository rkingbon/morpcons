/** @mc-source  Sunglasses: folded ↔ on — the temples swing open from the hinges and a glare streak slides across the dark lenses. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const lens = (s) => {
  const w = s > 0 ? 1 : 0;
  const X = (x) => 12 + (x - 12) * s;
  return `M ${X(2.5)} 10 L ${X(10.5)} 10 L ${X(10)} 14 A 3 3 0 0 ${w} ${X(7)} 16.8 L ${X(6)} 16.8 A 3.5 3.5 0 0 ${w} ${X(2.6)} 13.6 Z`;
};
const GL = [2.5, 10.5];
const GR = [21.5, 10.5];

export default registerMorpCon(defineMorpCon({
  name: 'sunglasses',
  title: 'Sunglasses',
  category: 'retail',
  tier: 'paid',
  tags: ['sunglasses', 'eyewear', 'accessories', 'shades', 'fashion'],
  states: ['folded', 'on'],
  duration: 760,
  parts: {
    glare: { role: 'mask', d: line(4.8, 15, 7.6, 11.6) + ' ' + line(15.8, 15, 18.6, 11.6), maskWidth: 0.7, x: -4, y: 7, on: { x: 0, y: 0 } },
    lensL: { d: lens(1), fill: 1, mask: 'glare' },
    lensR: { d: lens(-1), fill: 1, mask: 'glare' },
    bridge: { d: 'M 10.5 11 Q 12 9.6 13.5 11' },
    templeL: { d: 'M 2.5 10.5 L 4.5 5.5 C 5 4.4 5.8 4 7 4', origin: GL, rotate: 110, opacity: 0, on: { rotate: 0, opacity: 1 } },
    templeR: { d: 'M 21.5 10.5 L 19.5 5.5 C 19 4.4 18.2 4 17 4', origin: GR, rotate: -110, opacity: 0, on: { rotate: 0, opacity: 1 } },
  },
  transitions: {
    'folded>on': {
      templeL: { span: 0.55, ease: 'outBack' }, templeR: { span: 0.55, ease: 'outBack' },
      glare: { delay: 0.4, span: 0.6, ease: 'out' },
    },
    'on>folded': { glare: { span: 0.4, ease: 'in' }, templeL: { delay: 0.3, span: 0.6 }, templeR: { delay: 0.3, span: 0.6 } },
  },
}));
