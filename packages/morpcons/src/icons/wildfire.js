/** @mc-source  Wildfire: none ↔ burning — flames rise up behind the row of pine trees and a curl of smoke drifts up off them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line, polygon } from '../shapes.js';

const X = [4.6, 12, 19.4];
const tri = (x) => [[x - 2.4, 19], [x, 11.5], [x + 2.4, 19]];
const trees = X.map(tri);
// all three trees in one mask so the flames read as behind them
const treeMask = trees.map((p) => polygon(...p)).join(' ');
const flame = (cx, base, h, w) => blob([[cx, base - h, 0], [cx + w, base - h * 0.42], [cx + w * 0.75, base, 0.6], [cx - w * 0.75, base, 0.6], [cx - w, base - h * 0.42]]);
const smoke = blob([[9, 5.6], [10.1, 4.5], [9, 3.5], [10, 2.5]], { closed: false });
const B = 17;

export default registerMorpCon(defineMorpCon({
  name: 'wildfire',
  title: 'Wildfire',
  category: 'sky',
  tier: 'paid',
  tags: ['wildfire', 'fire', 'forest', 'smoke', 'alert'],
  states: ['none', 'burning'],
  duration: 700,
  parts: {
    trees: { role: 'mask', d: treeMask, fill: 1, maskWidth: 1.5 },
    f1: { d: flame(8.3, B, 0.6, 1), mask: 'trees', opacity: 0, burning: { d: flame(8.3, B, 10, 2.4), opacity: 1 } },
    f2: { d: flame(15.7, B, 0.6, 1), mask: 'trees', opacity: 0, burning: { d: flame(15.7, B, 8, 2.3), opacity: 1 } },
    t1: { d: polygon(...trees[0]) },
    t2: { d: polygon(...trees[1]) },
    t3: { d: polygon(...trees[2]) },
    trunks: { d: X.map((x) => line(x, 19, x, 21.5)).join(' ') },
    smoke: { d: smoke, draw: 0, opacity: 0, y: 1, burning: { draw: 1, opacity: 1, y: 0 } },
  },
  transitions: {
    'none>burning': { f1: { span: 0.7, ease: 'outBack' }, f2: { delay: 0.12, span: 0.7, ease: 'outBack' }, smoke: { delay: 0.5, span: 0.5, ease: 'out' } },
    'burning>none': { smoke: { span: 0.35 }, f1: { delay: 0.1, span: 0.7, ease: 'in' }, f2: { span: 0.7, ease: 'in' } },
  },
  loops: {
    burning: (t) => {
      const q = (t / 1800) % 1;
      return {
        f1: { scale: 1 + 0.05 * Math.sin(t / 130), y: 0.3 * Math.sin(t / 170) },
        f2: { scale: 1 + 0.05 * Math.sin(t / 150 + 1), y: 0.3 * Math.sin(t / 190 + 1) },
        smoke: { y: -q * 0.5, opacity: q < 0.2 ? q / 0.2 : 1 - (q - 0.2) / 0.8 * 0.7 },
      };
    },
  },
}));
