/** @mc-source  Run Tests: idle → running → passed / failed — the brackets spin into a ring, then the two dots stretch into a check or a cross. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, line } from '../shapes.js';

// A dot is a near-zero line, so it can stretch into one stroke of a check or a cross.
const dot = (x, y) => line(x, y, x + 0.01, y);

export default registerMorpCon(defineMorpCon({
  name: 'test',
  title: 'Run Tests',
  category: 'developer',
  tier: 'paid',
  tags: ['test', 'unit test', 'spec', 'qa', 'passing', 'failing'],
  states: ['idle', 'running', 'passed', 'failed'],
  cycle: ['idle', 'running', 'passed', 'idle', 'running', 'failed'],
  duration: 520,
  parts: {
    left: { d: arc(12, 12, 9, 140, 220), running: { d: arc(12, 12, 9, 110, 250) } },
    right: { d: arc(12, 12, 9, -40, 40), running: { d: arc(12, 12, 9, -70, 70) } },
    a: {
      d: dot(9.5, 12),
      running: { d: dot(9.5, 12), opacity: 0 },
      passed: { d: line(8, 12.5, 10.8, 15.3) },
      failed: { d: line(9, 9, 15, 15) },
    },
    b: {
      d: dot(14.5, 12),
      running: { d: dot(14.5, 12), opacity: 0 },
      passed: { d: line(10.8, 15.3, 16.2, 9) },
      failed: { d: line(15, 9, 9, 15) },
    },
  },
  loops: {
    running: (t) => ({
      left: { rotate: (t / 1000) * 360 },
      right: { rotate: (t / 1000) * 360 },
    }),
  },
  transitions: {
    'running>passed': { a: { span: 0.6, ease: 'out' }, b: { delay: 0.15, span: 0.7, ease: 'out', pop: 0.1 } },
    'running>failed': { a: { span: 0.6, ease: 'out', shake: 1 }, b: { delay: 0.15, span: 0.7, ease: 'out', shake: 1 } },
  },
}));
