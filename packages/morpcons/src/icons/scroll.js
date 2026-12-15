/** @mc-source  Scroll: idle ↔ scrolling — the touch point presses and slides up while the chevrons run upward. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

const chev = (y, dir, w = 3.5, h = 2.75) => poly([12 - w, y + dir * h], [12, y], [12 + w, y + dir * h]);

export default registerMorpCon(defineMorpCon({
  name: 'scroll',
  title: 'Scroll',
  category: 'cursors',
  tier: 'paid',
  tags: ['scroll', 'swipe up', 'page', 'gesture', 'touch', 'list'],
  states: ['idle', 'scrolling'],
  duration: 500,
  parts: {
    up: { d: chev(4, 1), scrolling: { d: chev(3, 1, 4, 3) } },
    tip: { d: circle(12, 12, 2.5), scrolling: { d: circle(12, 11, 2.5), fill: 1 } },
    down: { d: chev(20, -1), scrolling: { d: chev(19, -1, 2.5, 2), opacity: 0.45 } },
  },
  loops: {
    // chevrons keep running upward and fade out at the top
    scrolling: (t) => {
      const q = (t % 900) / 900;
      const o = q < 0.8 ? 1 : 1 - (q - 0.8) / 0.2 * 0.7;
      return { up: { y: -q * 1.2, opacity: o }, down: { y: -q * 2 } };
    },
  },
  transitions: {
    'idle>scrolling': { tip: { span: 0.5, pop: 0.12 }, up: { delay: 0.15, span: 0.7, ease: 'outBack' }, down: { delay: 0.15, span: 0.7 } },
    'scrolling>idle': { up: { span: 0.6 }, down: { span: 0.6 }, tip: { delay: 0.2, span: 0.6 } },
  },
}));
