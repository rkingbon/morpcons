/** @mc-source  Issue: open ↔ closed — the ring turns once as the center dot gives way to a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'issue',
  title: 'Issue',
  category: 'developer',
  tier: 'free',
  tags: ['issue', 'ticket', 'task', 'bug report', 'open', 'closed'],
  states: ['open', 'closed'],
  duration: 480,
  parts: {
    ring: { d: circle(12, 12, 9), closed: { rotate: 360 } },
    dot: { d: circle(12, 12, 1), fill: 1, closed: { scale: 0, opacity: 0 } },
    check: { d: poly([8, 12.5], [11, 15.5], [16.5, 9.5]), draw: 0, closed: { draw: 1 } },
  },
  transitions: {
    'open>closed': { dot: { span: 0.35, ease: 'in' }, check: { delay: 0.3, span: 0.7, ease: 'out', pop: 0.15 } },
    'closed>open': { check: { span: 0.4 }, dot: { delay: 0.35, span: 0.65, ease: 'outBack' } },
  },
}));
