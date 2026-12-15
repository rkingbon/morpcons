/** @mc-source  Human Review: pending → approved / rejected — the loop arrow beside the person stops and becomes a check or a cross. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, arcHead, circle, line, poly } from '../shapes.js';

const L = [18.5, 6.5];
const r = 3;

export default registerMorpCon(defineMorpCon({
  name: 'human-review',
  title: 'Human Review',
  category: 'ai',
  tier: 'paid',
  tags: ['human in the loop', 'review', 'approve', 'reject', 'oversight', 'moderation'],
  states: ['pending', 'approved', 'rejected'],
  duration: 480,
  parts: {
    head: { d: circle(8, 8.5, 3.5) },
    body: { d: 'M 2 20.5 C 2 16.6 4.7 14.5 8 14.5 C 11.3 14.5 14 16.6 14 20.5' },
    loop: { d: arc(L[0], L[1], r, -30, 240), origin: L, approved: { draw: 0, rotate: 120 }, rejected: { draw: 0, rotate: 120 } },
    tip: { d: arcHead(L[0], L[1], r, 240, 2.6), origin: L, approved: { opacity: 0, rotate: 120 }, rejected: { opacity: 0, rotate: 120 } },
    check: { d: poly([14.8, 7.2], [17.1, 9.5], [21.2, 4.8]), draw: 0, approved: { draw: 1 }, rejected: { draw: 0 } },
    x1: { d: line(15.5, 4.5, 20.5, 9.5), draw: 0, rejected: { draw: 1 } },
    x2: { d: line(20.5, 4.5, 15.5, 9.5), draw: 0, rejected: { draw: 1 } },
  },
  loops: {
    pending: (t) => ({ loop: { rotate: t * 0.3 }, tip: { rotate: t * 0.3 } }),
  },
  transitions: {
    'pending>approved': { loop: { span: 0.5, ease: 'in' }, tip: { span: 0.3 }, check: { delay: 0.4, span: 0.6, ease: 'out', pop: 0.15 } },
    'pending>rejected': { loop: { span: 0.5, ease: 'in' }, tip: { span: 0.3 }, x1: { delay: 0.4, span: 0.45, ease: 'out' }, x2: { delay: 0.55, span: 0.45, ease: 'out' } },
    'approved>rejected': { check: { span: 0.4 }, x1: { delay: 0.35, span: 0.4 }, x2: { delay: 0.55, span: 0.45 } },
    'rejected>approved': { x1: { span: 0.4 }, x2: { span: 0.4 }, check: { delay: 0.35, span: 0.65, pop: 0.15 } },
    'approved>pending': { check: { span: 0.4 }, loop: { delay: 0.3, span: 0.7, ease: 'out' }, tip: { delay: 0.6, span: 0.4 } },
    'rejected>pending': { x1: { span: 0.4 }, x2: { span: 0.4 }, loop: { delay: 0.3, span: 0.7, ease: 'out' }, tip: { delay: 0.6, span: 0.4 } },
  },
}));
