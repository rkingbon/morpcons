/** @mc-source  Customs: pending ↔ cleared — the rubber stamp presses down onto the declaration form and lifts away, leaving a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'customs',
  title: 'Customs',
  category: 'shipping',
  tier: 'paid',
  tags: ['customs', 'duties', 'import', 'clearance', 'declaration'],
  states: ['pending', 'cleared'],
  duration: 620,
  parts: {
    form: { d: rect(3, 10.5, 18, 10.5, 1.5) },
    l1: { d: line(6, 14, 10.5, 14) },
    l2: { d: line(6, 17.5, 9, 17.5) },
    knob: { d: circle(16, 3.3, 1.3) },
    neck: { d: line(16, 4.6, 16, 6) },
    pad: { d: rect(12, 6, 8, 2.5, 1) },
    check: { d: poly([13.5, 15.5], [15.3, 17.3], [18.5, 13.8]), draw: 0, cleared: { draw: 1 } },
  },
  transitions: {
    'pending>cleared': {
      knob: { span: 0.6, hop: -3.5, ease: 'linear' }, neck: { span: 0.6, hop: -3.5, ease: 'linear' }, pad: { span: 0.6, hop: -3.5, ease: 'linear' },
      form: { delay: 0.2, span: 0.3, hop: -0.4 },
      check: { delay: 0.45, span: 0.55, ease: 'out' },
    },
    'cleared>pending': { check: { span: 0.6 } },
  },
}));
