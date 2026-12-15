/** @mc-source  Computer Use: idle ↔ acting — the pointer glides across the screen and clicks with a repeating ripple. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, line, polygon, rect } from '../shapes.js';

const T0 = [6, 6];
const T1 = [10.5, 8];
// kite-shaped cursor pointing up-left
const ptr = ([x, y]) => polygon([x, y], [x + 6.2, y + 2.5], [x + 3, y + 3], [x + 2.5, y + 6.2]);

export default registerMorpCon(defineMorpCon({
  name: 'computer-use',
  title: 'Computer Use',
  category: 'ai',
  tier: 'paid',
  tags: ['computer use', 'agent', 'automation', 'browser', 'click', 'operate'],
  states: ['idle', 'acting'],
  duration: 560,
  parts: {
    screen: { d: rect(2, 3, 20, 14, 2) },
    stand: { d: line(12, 17, 12, 21) },
    base: { d: line(8, 21, 16, 21) },
    ripple: { d: arc(T1[0], T1[1], 3, 95, 355), origin: T1, opacity: 0, scale: 0.4, acting: { opacity: 1, scale: 1 } },
    pointer: { d: ptr(T0), fill: 1, origin: T0, acting: { d: ptr(T1) } },
  },
  timing: {
    pointer: { span: 0.6, ease: 'inOut' },
    ripple: { delay: 0.55, span: 0.45, ease: 'out' },
  },
  transitions: {
    'acting>idle': { ripple: { delay: 0, span: 0.3 }, pointer: { delay: 0.2, span: 0.8 } },
  },
  loops: {
    acting: (t) => {
      const p = (t / 1400) % 1;
      const press = p < 0.12 ? Math.sin((p / 0.12) * Math.PI) : 0;
      return {
        pointer: { scale: 1 - 0.12 * press },
        ripple: { scale: 0.8 + 0.35 * p, opacity: 1 - p * 0.9 },
      };
    },
  },
}));
