/** @mc-source  Smartphone: locked ↔ unlocked — the padlock shackle springs open and the home bar draws in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'smartphone',
  title: 'Smartphone',
  category: 'hardware',
  tier: 'free',
  tags: ['smartphone', 'phone', 'mobile', 'device', 'iphone', 'android'],
  states: ['locked', 'unlocked'],
  duration: 520,
  parts: {
    frame: { d: rect(5.5, 2, 13, 20, 2.5) },
    lock: { d: rect(9, 11, 6, 4.5, 1), origin: [12, 13] },
    shackle: {
      d: 'M 10.5 11 L 10.5 9 A 1.5 1.5 0 0 1 13.5 9 L 13.5 11',
      unlocked: { d: 'M 10.5 11 L 10.5 7.5 A 1.5 1.5 0 0 1 13.5 7.5 L 13.5 8.5' },
    },
    bar: { d: line(10, 19, 14, 19), draw: 0, unlocked: { draw: 1 } },
  },
  transitions: {
    'locked>unlocked': {
      shackle: { span: 0.7, ease: 'outBack' },
      lock: { pop: 0.08, span: 0.5 },
      bar: { delay: 0.4, span: 0.6, ease: 'out' },
    },
    'unlocked>locked': {
      bar: { span: 0.4 },
      shackle: { delay: 0.2, span: 0.6, ease: 'in' },
      lock: { delay: 0.6, span: 0.4, pop: 0.06 },
    },
  },
}));
