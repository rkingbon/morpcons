/** @mc-source  Saw: idle ↔ sawing — the blade drops onto the plank and saws back and forth while sawdust falls below. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

// hand saw: D-shaped handle on the left, blade tapering to the right, a few teeth
const Y = 3.5; // drawn at the top, placed by this offset
const saw = [
  `M 3 ${6.5 + Y} C 3 ${5.4 + Y} 3.9 ${4.5 + Y} 5 ${4.5 + Y} L 8.5 ${4.5 + Y} L 21 ${7.5 + Y} L 21 ${11 + Y}`,
  `L 19.5 ${12.5 + Y} L 18 ${11 + Y} L 16.5 ${12.5 + Y} L 15 ${11 + Y} L 13.5 ${12.5 + Y} L 12 ${11 + Y} L 10.5 ${12.5 + Y} L 8.5 ${11 + Y}`,
  `L 8.5 ${13 + Y} L 5 ${13 + Y} C 3.9 ${13 + Y} 3 ${12.1 + Y} 3 ${11 + Y} Z`,
].join(' ');
const grip = line(5.5, 7 + Y, 5.5, 10.5 + Y);
const DOWN = 1;
const PLANK = 17.5;
const dust = (x) => ({ d: circle(x, PLANK + 1.5, 0.01), fill: 1, opacity: 0, sawing: { d: circle(x, PLANK + 3, 0.5), opacity: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'saw',
  title: 'Saw',
  category: 'workshop',
  tier: 'paid',
  tags: ['saw', 'cut', 'wood', 'blade'],
  states: ['idle', 'sawing'],
  duration: 520,
  parts: {
    saw: { d: saw, sawing: { y: DOWN } },
    grip: { d: grip, sawing: { y: DOWN } },
    plank: { d: line(12, PLANK + 1.5, 12, PLANK + 1.5), opacity: 0, sawing: { d: line(3, PLANK + 1.5, 21, PLANK + 1.5), opacity: 1 } },
    d1: dust(10),
    d2: dust(15),
  },
  loops: {
    sawing: (t) => {
      const s = Math.sin(t / 150);
      const p = (t / 600) % 1;
      const q = (p + 0.5) % 1;
      return {
        saw: { x: 1.4 * s },
        grip: { x: 1.4 * s },
        d1: { y: -1 + 1.2 * p, opacity: Math.sin(Math.PI * p) },
        d2: { y: -1 + 1.2 * q, opacity: Math.sin(Math.PI * q) },
      };
    },
  },
  transitions: {
    'idle>sawing': {
      plank: { span: 0.5, ease: 'out' },
      saw: { delay: 0.2, span: 0.6, ease: 'out' },
      grip: { delay: 0.2, span: 0.6, ease: 'out' },
      d1: { delay: 0.6, span: 0.4 },
      d2: { delay: 0.7, span: 0.3 },
    },
    'sawing>idle': {
      d1: { span: 0.3 },
      d2: { span: 0.3 },
      saw: { span: 0.7, ease: 'outBack' },
      grip: { span: 0.7, ease: 'outBack' },
      plank: { delay: 0.4, span: 0.6 },
    },
  },
}));
