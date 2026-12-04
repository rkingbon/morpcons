/** @mc-source  Sample Rack: empty ↔ full — three test tubes drop through the holes of the rack one after another. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const tube = (x) => ({ d: line(x, 4, x, 16), y: -7, opacity: 0, full: { y: 0, opacity: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'tube-rack',
  title: 'Sample Rack',
  category: 'lab',
  tier: 'paid',
  tags: ['rack', 'samples', 'tubes', 'batch', 'lab'],
  states: ['empty', 'full'],
  duration: 560,
  parts: {
    top: { d: 'M 3 10 L 5.5 10 M 9.5 10 L 10 10 M 14 10 L 14.5 10 M 18.5 10 L 21 10' },
    legs: { d: 'M 4 10 L 4 20 M 20 10 L 20 20' },
    bottom: { d: line(4, 20, 20, 20) },
    t1: tube(7.5),
    t2: tube(12),
    t3: tube(16.5),
  },
  transitions: {
    'empty>full': {
      t1: { span: 0.5, ease: 'out' },
      t2: { delay: 0.2, span: 0.5, ease: 'out' },
      t3: { delay: 0.4, span: 0.5, ease: 'out' },
      bottom: { delay: 0.7, span: 0.3, hop: 0.4 },
    },
    'full>empty': {
      t3: { span: 0.5, ease: 'in' },
      t2: { delay: 0.2, span: 0.5, ease: 'in' },
      t1: { delay: 0.4, span: 0.5, ease: 'in' },
    },
  },
}));
