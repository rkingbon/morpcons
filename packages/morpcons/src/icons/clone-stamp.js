/** @mc-source  Clone Stamp: idle ↔ stamped — the stamp presses down with a squash and a copy of its print appears beneath. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const press = (d) => ({ d, origin: [12, 15], stamped: { y: 1.5 } });

export default registerMorpCon(defineMorpCon({
  name: 'clone-stamp',
  title: 'Clone Stamp',
  category: 'creative',
  tier: 'paid',
  tags: ['clone', 'stamp', 'duplicate', 'retouch'],
  states: ['idle', 'stamped'],
  duration: 560,
  parts: {
    knob: press(circle(12, 5, 2.5)),
    stem: press(line(12, 7.5, 12, 10.5)),
    base: press(rect(5, 10.5, 14, 4.5, 1.2)),
    print: { d: line(6, 20.5, 18, 20.5), draw: 0, stamped: { draw: 1 } },
    ghost: { d: line(9, 18.5, 15, 18.5), opacity: 0, stamped: { opacity: 0.4 } },
  },
  transitions: {
    'idle>stamped': {
      knob: { span: 0.45, ease: 'in', pop: 0.06 },
      stem: { span: 0.45, ease: 'in' },
      base: { span: 0.45, ease: 'in', pop: 0.08 },
      print: { delay: 0.4, span: 0.6, ease: 'out' },
      ghost: { delay: 0.5, span: 0.5 },
    },
    'stamped>idle': {
      print: { span: 0.5 },
      ghost: { span: 0.4 },
      knob: { delay: 0.2, span: 0.8, ease: 'outBack' },
      stem: { delay: 0.2, span: 0.8, ease: 'outBack' },
      base: { delay: 0.2, span: 0.8, ease: 'outBack' },
    },
  },
}));
