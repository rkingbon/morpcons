/** @mc-source  CI Pipeline: idle → running → passed / failed — the stages light up in turn, then the last one becomes a check or a cross. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

const ring = (x) => circle(x, 12, 2);

export default registerMorpCon(defineMorpCon({
  name: 'pipeline',
  title: 'CI Pipeline',
  category: 'developer',
  tier: 'free',
  tags: ['ci', 'pipeline', 'build', 'checks', 'actions', 'cd'],
  states: ['idle', 'running', 'passed', 'failed'],
  cycle: ['idle', 'running', 'passed', 'idle', 'running', 'failed'],
  duration: 520,
  parts: {
    s0: { d: ring(5), origin: [5, 12], running: { fill: 1 }, passed: { fill: 1 }, failed: { fill: 1 } },
    s1: { d: ring(12), origin: [12, 12], running: { fill: 1 }, passed: { fill: 1 }, failed: { fill: 1 } },
    s2: { d: ring(19), origin: [19, 12], passed: { scale: 0, opacity: 0 }, failed: { scale: 0, opacity: 0 } },
    j0: { d: line(8, 12, 9, 12) },
    j1: { d: line(15, 12, 16, 12) },
    check: { d: poly([16.5, 12], [18.3, 13.8], [21.2, 10]), draw: 0, passed: { draw: 1 } },
    x0: { d: line(17, 10, 21, 14), draw: 0, failed: { draw: 1 } },
    x1: { d: line(21, 10, 17, 14), draw: 0, failed: { draw: 1 } },
  },
  loops: {
    running: (t) => ({ s2: { opacity: 0.6 + 0.4 * Math.cos((t / 900) * Math.PI * 2), scale: 1 + 0.08 * Math.sin((t / 900) * Math.PI * 2) } }),
  },
  transitions: {
    'idle>running': { s0: { span: 0.45, pop: 0.2 }, s1: { delay: 0.35, span: 0.45, pop: 0.2 } },
    'running>passed': { s2: { span: 0.4, ease: 'in' }, check: { delay: 0.3, span: 0.7, ease: 'out', pop: 0.15 } },
    'running>failed': { s2: { span: 0.4, ease: 'in' }, x0: { delay: 0.3, span: 0.45, ease: 'out', shake: 1.2 }, x1: { delay: 0.5, span: 0.5, ease: 'out', shake: 1.2 } },
    'passed>idle': { check: { span: 0.4 }, s2: { delay: 0.3, span: 0.7, ease: 'outBack' }, s0: { delay: 0.2 , span: 0.6 }, s1: { delay: 0.2, span: 0.6 } },
    'failed>idle': { x0: { span: 0.4 }, x1: { span: 0.4 }, s2: { delay: 0.3, span: 0.7, ease: 'outBack' }, s0: { delay: 0.2, span: 0.6 }, s1: { delay: 0.2, span: 0.6 } },
  },
}));
