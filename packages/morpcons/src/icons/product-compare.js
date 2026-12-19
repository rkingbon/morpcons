/** @mc-source  Compare Products: idle ↔ comparing — two product cards slide apart onto a balance and its beam tips. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const A = 10; // tip angle
const dy = 7 * Math.sin((A * Math.PI) / 180);
const card = (x, dx, ty) => ({
  d: rect(x, 9, 6, 11, 1.5) + ' ' + line(x + 1.8, 16.5, x + 4.2, 16.5),
  x: dx,
  comparing: { x: 0, y: ty },
});
const string = (x, ty) => ({ d: line(x, 6, x, 9), opacity: 0, comparing: { opacity: 1, y: ty } });

export default registerMorpCon(defineMorpCon({
  name: 'product-compare',
  title: 'Compare Products',
  category: 'retail',
  tier: 'paid',
  tags: ['compare', 'versus', 'products', 'side by side', 'specs'],
  states: ['idle', 'comparing'],
  duration: 800,
  parts: {
    beam: { d: line(4, 4.5, 20, 4.5) + ' ' + line(12, 4.5, 12, 21), origin: [12, 4.5], opacity: 0, comparing: { opacity: 1 } },
    sl: string(5.5, -dy),
    sr: string(18.5, dy),
    left: card(2.5, 3, -dy),
    right: card(15.5, -3, dy),
  },
  timing: {
    left: { span: 0.6 }, right: { span: 0.6 },
    sl: { delay: 0.4, span: 0.4 }, sr: { delay: 0.4, span: 0.4 },
    beam: { delay: 0.3, span: 0.5 },
  },
  transitions: {
    'idle>comparing': {
      beam: { delay: 0.3, span: 0.7, wiggle: A },
      left: { span: 1, ease: 'spring' }, right: { span: 1, ease: 'spring' },
    },
    'comparing>idle': { sl: { delay: 0, span: 0.3 }, sr: { delay: 0, span: 0.3 }, beam: { delay: 0, span: 0.4 }, left: { delay: 0.2, span: 0.6 }, right: { delay: 0.2, span: 0.6 } },
  },
}));
