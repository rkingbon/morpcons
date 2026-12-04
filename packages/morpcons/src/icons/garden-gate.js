/** @mc-source  Garden Gate: closed ↔ open — the picket panel swings out around the left post and foreshortens into a perspective parallelogram. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'garden-gate',
  title: 'Garden Gate',
  category: 'outdoors',
  tier: 'paid',
  tags: ['gate', 'fence', 'garden', 'yard', 'entrance'],
  states: ['closed', 'open'],
  duration: 600,
  parts: {
    postL: { d: line(4, 4, 4, 21) },
    postR: { d: line(20, 4, 20, 21) },
    p0: { d: line(8, 7, 8, 19), open: { d: line(6.5, 7, 6.5, 19) } },
    p1: { d: line(12, 7, 12, 19), open: { d: line(8.5, 8, 8.5, 18), opacity: 0 } },
    p2: { d: line(16, 7, 16, 19), open: { d: line(10.5, 9.5, 10.5, 16.5) } },
    r0: { d: line(5, 10, 19, 10), open: { d: line(6.5, 10, 10.5, 11.2) } },
    r1: { d: line(5, 16, 19, 16), open: { d: line(6.5, 16, 10.5, 14.8) } },
  },
  transitions: {
    'closed>open': {
      p0: { span: 0.85, ease: 'out' }, p1: { span: 0.85, ease: 'out' }, p2: { span: 0.85, ease: 'outBack' },
      r0: { span: 0.85, ease: 'out' }, r1: { span: 0.85, ease: 'out' },
    },
    'open>closed': {
      p0: { span: 0.75, ease: 'in' }, p1: { span: 0.75, ease: 'in' }, p2: { span: 0.75, ease: 'in' },
      r0: { span: 0.75, ease: 'in' }, r1: { span: 0.75, ease: 'in' },
      postR: { delay: 0.72, span: 0.28, shake: 0.4 },
    },
  },
}));
