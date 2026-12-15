/** @mc-source  Scroll to Top: idle → scrolling — the arrow shoots up and vanishes through the bar while a fresh arrow rises from below and lands with a bounce. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const stem = line(12, 8.5, 12, 20.5);
const tip = poly([6.5, 14], [12, 8.5], [17.5, 14]);
const RISE = 14;

export default registerMorpCon(defineMorpCon({
  name: 'scroll-to-top',
  title: 'Scroll to Top',
  category: 'pointers',
  tier: 'free',
  tags: ['scroll', 'top', 'back to top', 'up', 'page'],
  states: ['idle', 'scrolling'],
  revert: { scrolling: 900 },
  duration: 560,
  parts: {
    // hides everything above the bar; counter-moves so it stays put while the arrow it masks rises
    sky: { role: 'mask', d: rect(-6, -20, 36, 25.5), fill: 1, scrolling: { y: RISE } },
    bar: { d: line(5, 3.5, 19, 3.5) },
    stemA: { d: stem, mask: 'sky', scrolling: { y: -RISE, opacity: 0 } },
    tipA: { d: tip, mask: 'sky', scrolling: { y: -RISE, opacity: 0 } },
    stemB: { d: stem, y: 8, opacity: 0, scrolling: { y: 0, opacity: 1 } },
    tipB: { d: tip, y: 8, opacity: 0, scrolling: { y: 0, opacity: 1 } },
  },
  transitions: {
    'idle>scrolling': {
      sky: { span: 0.42, ease: 'in' },
      stemA: { span: 0.42, ease: 'in' },
      tipA: { span: 0.42, ease: 'in' },
      stemB: { delay: 0.36, span: 0.64, ease: 'outBack' },
      tipB: { delay: 0.36, span: 0.64, ease: 'outBack' },
    },
    // the two arrows are identical in place: swap them invisibly at the very end
    'scrolling>idle': {
      duration: 200,
      sky: { delay: 0.95, span: 0.05 },
      stemA: { delay: 0.95, span: 0.05 },
      tipA: { delay: 0.95, span: 0.05 },
      stemB: { delay: 0.95, span: 0.05 },
      tipB: { delay: 0.95, span: 0.05 },
    },
  },
}));
