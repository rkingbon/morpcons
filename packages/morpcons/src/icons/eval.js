/** @mc-source  Evaluation: idle → running → passed — checks tick down the three rows one by one, then the clip fills with a pop. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const board = 'M 16 4 L 18 4 C 19.1 4 20 4.9 20 6 L 20 20 C 20 21.1 19.1 22 18 22 L 6 22 C 4.9 22 4 21.1 4 20 L 4 6 C 4 4.9 4.9 4 6 4 L 8 4';
const ROWS = [10, 14, 18];
const rows = {};
ROWS.forEach((y, i) => {
  rows[`t${i}`] = { d: line(12, y, 17, y) };
  rows[`c${i}`] = { d: poly([6.8, y], [8.1, y + 1.3], [10.3, y - 1.1]), draw: 0, running: { draw: 1 }, passed: { draw: 1 } };
});
// running loop: all ticked → fade → re-tick row by row (continuous at the seam)
const smooth = (a, b, x) => Math.min(1, Math.max(0, (x - a) / (b - a)));

export default registerMorpCon(defineMorpCon({
  name: 'eval',
  title: 'Evaluation',
  category: 'ai',
  tier: 'paid',
  tags: ['eval', 'evaluation', 'benchmark', 'test', 'score', 'quality'],
  states: ['idle', 'running', 'passed'],
  duration: 620,
  parts: {
    board: { d: board },
    clip: { d: rect(8, 2, 8, 4, 1), origin: [12, 4], passed: { fill: 1 } },
    ...rows,
  },
  loops: {
    running: (t) => {
      const p = (t / 2200) % 1;
      const o = (i) => (p < 0.55 ? 1 : p < 0.65 ? 1 - smooth(0.55, 0.65, p) : smooth(0.7 + i * 0.1, 0.78 + i * 0.1, p));
      return { c0: { opacity: o(0) }, c1: { opacity: o(1) }, c2: { opacity: o(2) } };
    },
  },
  transitions: {
    'idle>running': { c0: { span: 0.4, ease: 'out' }, c1: { delay: 0.3, span: 0.4, ease: 'out' }, c2: { delay: 0.6, span: 0.4, ease: 'out' } },
    'running>passed': { clip: { span: 0.6, pop: 0.25, ease: 'out' }, c0: { span: 0.5, pop: 0.2 }, c1: { delay: 0.1, span: 0.5, pop: 0.2 }, c2: { delay: 0.2, span: 0.5, pop: 0.2 } },
    'idle>passed': { c0: { span: 0.4, ease: 'out' }, c1: { delay: 0.2, span: 0.4, ease: 'out' }, c2: { delay: 0.4, span: 0.4, ease: 'out' }, clip: { delay: 0.5, span: 0.5, pop: 0.25 } },
    'passed>idle': { clip: { span: 0.4 }, c2: { span: 0.4 }, c1: { delay: 0.15, span: 0.4 }, c0: { delay: 0.3, span: 0.4 } },
  },
}));
