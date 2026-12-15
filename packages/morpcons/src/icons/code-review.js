/** @mc-source  Code Review: pending → approved → changes — the eye between the brackets closes into a check or a ± diff. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'code-review',
  title: 'Code Review',
  category: 'developer',
  tier: 'paid',
  tags: ['code review', 'review', 'approve', 'request changes', 'pr', 'feedback'],
  states: ['pending', 'approved', 'changes'],
  duration: 480,
  parts: {
    left: { d: poly([6.5, 7], [2.5, 12], [6.5, 17]) },
    right: { d: poly([17.5, 7], [21.5, 12], [17.5, 17]) },
    eye: {
      d: 'M 8.5 12 C 10 9.2 14 9.2 15.5 12 C 14 14.8 10 14.8 8.5 12 Z',
      approved: { d: 'M 8.5 12 C 10 12 14 12 15.5 12 C 14 12 10 12 8.5 12 Z', opacity: 0 },
      changes: { d: 'M 8.5 12 C 10 12 14 12 15.5 12 C 14 12 10 12 8.5 12 Z', opacity: 0 },
    },
    pupil: { d: circle(12, 12, 0.6), fill: 1, approved: { opacity: 0, scale: 0 }, changes: { opacity: 0, scale: 0 } },
    check: { d: poly([8.5, 12.5], [11, 15], [15.5, 9.5]), draw: 0, approved: { draw: 1 } },
    plusV: { d: line(12, 6.5, 12, 11.5), draw: 0, changes: { draw: 1 } },
    plusH: { d: line(9.5, 9, 14.5, 9), draw: 0, changes: { draw: 1 } },
    minus: { d: line(9.5, 16, 14.5, 16), draw: 0, changes: { draw: 1 } },
  },
  transitions: {
    'pending>approved': { eye: { span: 0.4, ease: 'in' }, pupil: { span: 0.3 }, check: { delay: 0.3, span: 0.7, ease: 'out', pop: 0.15 } },
    'approved>changes': { check: { span: 0.4 }, plusH: { delay: 0.3, span: 0.5 }, plusV: { delay: 0.4, span: 0.5 }, minus: { delay: 0.5, span: 0.5 } },
    'changes>pending': { plusV: { span: 0.4 }, plusH: { span: 0.4 }, minus: { span: 0.4 }, eye: { delay: 0.3, span: 0.7, ease: 'out' }, pupil: { delay: 0.45, span: 0.55, ease: 'outBack' } },
    'pending>changes': { eye: { span: 0.4, ease: 'in' }, pupil: { span: 0.3 }, plusH: { delay: 0.3, span: 0.5 }, plusV: { delay: 0.4, span: 0.5 }, minus: { delay: 0.5, span: 0.5 } },
    'approved>pending': { check: { span: 0.4 }, eye: { delay: 0.3, span: 0.7, ease: 'out' }, pupil: { delay: 0.45, span: 0.55, ease: 'outBack' } },
    'changes>approved': { plusV: { span: 0.4 }, plusH: { span: 0.4 }, minus: { span: 0.4 }, check: { delay: 0.3, span: 0.7, ease: 'out', pop: 0.15 } },
  },
}));
