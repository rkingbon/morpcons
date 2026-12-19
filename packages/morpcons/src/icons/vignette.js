/** @mc-source  Vignette: off ↔ on — dark shaded corners fade in around the frame, closing in on the bright oval. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, ellipsePts, rect } from '../shapes.js';

// Corner wedge between the frame corner and the oval, built at top-left and mirrored.
const wedge = (sx, sy) => {
  const p = (x, y) => [12 + sx * (x - 12), 12 + sy * (y - 12)];
  const [a, b, c, d, e] = [p(3, 10), p(3, 5), p(5, 3), p(10, 3), p(4.6, 4.6)];
  return `M ${a} L ${b} Q ${p(3, 3)} ${c} L ${d} Q ${e} ${a} Z`.replace(/,/g, ' ');
};
const shade = (sx, sy) => ({ d: wedge(sx, sy), origin: [12 - sx * 9, 12 - sy * 9], fill: 1, opacity: 0, scale: 0.4, on: { opacity: 0.85, scale: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'vignette',
  title: 'Vignette',
  category: 'camera',
  tier: 'paid',
  tags: ['vignette', 'edge', 'darken', 'effect'],
  states: ['off', 'on'],
  duration: 640,
  parts: {
    frame: { d: rect(3, 3, 18, 18, 2) },
    oval: { d: blob(ellipsePts(12, 12, 5.5, 4.5, 12)), opacity: 0.4, on: { opacity: 1 } },
    tl: shade(1, 1),
    tr: shade(-1, 1),
    br: shade(-1, -1),
    bl: shade(1, -1),
  },
  timing: { tl: { span: 0.7, ease: 'out' }, tr: { delay: 0.1, span: 0.7, ease: 'out' }, br: { delay: 0.2, span: 0.7, ease: 'out' }, bl: { delay: 0.3, span: 0.7, ease: 'out' } },
}));
