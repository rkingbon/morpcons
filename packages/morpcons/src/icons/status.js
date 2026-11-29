/** @mc-source  Status: loading → success | error */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'status',
  title: 'Status',
  category: 'status',
  tier: 'paid',
  tags: ['loading', 'success', 'error', 'spinner', 'check', 'fail', 'progress', 'result'],
  states: ['loading', 'success', 'error'],
  duration: 480,
  parts: {
    ring: { d: circle(12, 12, 9), draw: 0.3, success: { draw: 1 }, error: { draw: 1 } },
    check: { d: poly([7.5, 12.4], [10.6, 15.5], [16.5, 9.2]), draw: 0, success: { draw: 1 } },
    x1: { d: line(9, 9, 15, 15), draw: 0, error: { draw: 1 } },
    x2: { d: line(15, 9, 9, 15), draw: 0, error: { draw: 1 } },
  },
  loops: { loading: (t) => ({ ring: { rotate: t * 0.48 } }) },
  transitions: {
    'loading>success': { ring: { span: 0.6 }, check: { delay: 0.35, span: 0.65, ease: 'out', pop: 0.15 } },
    'loading>error': { ring: { span: 0.6, shake: 1.6 }, x1: { delay: 0.35, span: 0.4, shake: 1.6 }, x2: { delay: 0.55, span: 0.45, shake: 1.6 } },
    'success>error': { check: { span: 0.4 }, x1: { delay: 0.3, span: 0.4, shake: 1.6 }, x2: { delay: 0.5, span: 0.5, shake: 1.6 }, ring: { shake: 1.6 } },
  },
}));
