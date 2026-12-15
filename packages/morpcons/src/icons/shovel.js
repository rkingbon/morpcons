/** @mc-source  Shovel: idle ↔ digging — the shovel pushes into the ground and rocks back, lifting clods of soil. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

// Drawn upright (grip at the top, blade at the bottom), then leaned with `rotate` around C.
const C = [12, 12];
const grip = line(10, 3, 14, 3);
const shaft = line(12, 3, 12, 13);
const blade = 'M 9 13 L 15 13 L 15 17 C 15 18.8 13.6 20.3 12 21 C 10.4 20.3 9 18.8 9 17 Z';
const lean = (d) => ({ d, origin: C, rotate: 35, x: -1, y: -1, digging: { rotate: 20, x: -1.5, y: 0.5 } });
const clod = (x, y, r) => ({ d: circle(x, y + 2, 0.01), fill: 1, opacity: 0, digging: { d: circle(x, y, r), opacity: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'shovel',
  title: 'Shovel',
  category: 'workshop',
  tier: 'paid',
  tags: ['shovel', 'dig', 'spade', 'garden'],
  states: ['idle', 'digging'],
  duration: 520,
  parts: {
    ground: { d: line(12, 20.5, 12, 20.5), opacity: 0, digging: { d: line(3, 20.5, 21, 20.5), opacity: 1 } },
    grip: lean(grip),
    shaft: lean(shaft),
    blade: lean(blade),
    c1: clod(5, 17, 0.9),
    c2: clod(7.5, 15, 0.7),
    c3: clod(4, 13.5, 0.6),
  },
  loops: {
    digging: (t) => {
      const s = Math.sin(t / 220);
      return {
        grip: { rotate: 4 * s },
        shaft: { rotate: 4 * s },
        blade: { rotate: 4 * s },
        c1: { y: -0.6 * Math.max(0, s) },
        c2: { y: -0.8 * Math.max(0, s) },
        c3: { y: -0.5 * Math.max(0, s) },
      };
    },
  },
  transitions: {
    'idle>digging': {
      ground: { span: 0.5, ease: 'out' },
      grip: { delay: 0.1, span: 0.6, ease: 'outBack' },
      shaft: { delay: 0.1, span: 0.6, ease: 'outBack' },
      blade: { delay: 0.1, span: 0.6, ease: 'outBack' },
      c1: { delay: 0.5, span: 0.5, ease: 'outBack' },
      c2: { delay: 0.55, span: 0.45, ease: 'outBack' },
      c3: { delay: 0.6, span: 0.4, ease: 'outBack' },
    },
    'digging>idle': {
      c1: { span: 0.3 },
      c2: { span: 0.3 },
      c3: { span: 0.3 },
      grip: { span: 0.7, ease: 'outBack' },
      shaft: { span: 0.7, ease: 'outBack' },
      blade: { span: 0.7, ease: 'outBack' },
      ground: { delay: 0.4, span: 0.6 },
    },
  },
}));
