/** @mc-source  Smokestack: idle ↔ smoking — curls of smoke rise and grow from the tops of two chimneys. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const curl = (x, y, h) => `M ${x} ${y} C ${x - 2} ${y - h * 0.3} ${x + 2.4} ${y - h * 0.55} ${x + 0.6} ${y - h}`;
const S1 = [7.5, 7.2];
const S2 = [15.25, 11.2];

export default registerMorpCon(defineMorpCon({
  name: 'smokestack',
  title: 'Smokestack',
  category: 'ecology',
  tier: 'paid',
  tags: ['smokestack', 'factory', 'pollution', 'industry', 'emissions'],
  states: ['idle', 'smoking'],
  duration: 760,
  parts: {
    ground: { d: line(2.5, 21, 21.5, 21) },
    c1: { d: poly([5, 21], [5.8, 9], [9.2, 9], [10, 21]) + ' M 5.5 13 L 9.5 13' },
    c2: { d: poly([13, 21], [13.7, 13], [16.8, 13], [17.5, 21]) + ' M 13.4 16.5 L 17.1 16.5' },
    s1: { d: curl(S1[0], S1[1], 5), origin: S1, draw: 0, opacity: 0, smoking: { draw: 1, opacity: 1 } },
    s2: { d: curl(S2[0], S2[1], 5), origin: S2, draw: 0, opacity: 0, smoking: { draw: 1, opacity: 1 } },
  },
  loops: {
    smoking: (t) => {
      const a = Math.sin(t / 420);
      const b = Math.sin(t / 420 + 1.7);
      return { s1: { x: 0.4 * a, scale: 1 + 0.05 * b }, s2: { x: 0.4 * b, scale: 1 + 0.05 * a } };
    },
  },
  transitions: {
    'idle>smoking': { s1: { span: 0.6, ease: 'out' }, s2: { delay: 0.3, span: 0.6, ease: 'out' } },
    'smoking>idle': { s2: { span: 0.4 }, s1: { delay: 0.15, span: 0.4 } },
  },
}));
