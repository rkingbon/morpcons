/** @mc-source  Audit Log: idle ↔ logged — a new line writes onto the clipboard list while the clock badge's hand ticks forward. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const C = [17.5, 17.5];

export default registerMorpCon(defineMorpCon({
  name: 'audit-log',
  title: 'Audit Log',
  category: 'privacy',
  tier: 'paid',
  tags: ['audit log', 'activity log', 'history', 'compliance', 'trail', 'events'],
  states: ['idle', 'logged'],
  duration: 620,
  parts: {
    m: { role: 'mask', d: circle(C[0], C[1], 4.5), fill: 1, maskWidth: 2.4 },
    board: { d: rect(3, 4, 13, 17.5, 2), mask: 'm' },
    clip: { d: rect(6.5, 2.5, 6, 3, 1) },
    l1: { d: line(6.5, 9.5, 12.5, 9.5) },
    l2: { d: line(6.5, 13, 12.5, 13), mask: 'm' },
    l3: { d: line(6.5, 16.5, 10.5, 16.5), draw: 0, logged: { draw: 1 } },
    clock: { d: circle(C[0], C[1], 3.6) },
    hand: { d: 'M 17.5 15.6 L 17.5 17.5 L 18.9 18.4', origin: C, logged: { rotate: 90 } },
  },
  transitions: {
    'idle>logged': { l3: { span: 0.6, ease: 'out' }, hand: { delay: 0.45, span: 0.55, ease: 'outBack' } },
    'logged>idle': { hand: { span: 0.5 }, l3: { delay: 0.2, span: 0.6 } },
  },
}));
