/** @mc-source  Lab Scale: empty ↔ weighing — a sample drops onto the pan, the pan dips 1px and the display shows a reading. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'lab-scale',
  title: 'Lab Scale',
  category: 'lab',
  tier: 'paid',
  tags: ['scale', 'weigh', 'balance', 'mass', 'lab'],
  states: ['empty', 'weighing'],
  duration: 520,
  parts: {
    base: { d: rect(3, 15, 18, 6, 2) },
    display: { d: line(6.5, 18, 10, 18) },
    reading: { d: circle(16.5, 18, 0.9), origin: [16.5, 18], fill: 1, scale: 0, opacity: 0, weighing: { scale: 1, opacity: 1 } },
    post: { d: line(12, 11.5, 12, 15) },
    pan: { d: line(6.5, 11, 17.5, 11), weighing: { y: 1 } },
    sample: { d: circle(12, 7, 2), y: -5, opacity: 0, weighing: { y: 1, opacity: 1 } },
  },
  transitions: {
    'empty>weighing': {
      sample: { span: 0.55, ease: 'in' },
      pan: { delay: 0.45, span: 0.55, ease: 'outBack' },
      reading: { delay: 0.6, span: 0.4, ease: 'outBack' },
    },
    'weighing>empty': {
      reading: { span: 0.3 },
      sample: { delay: 0.15, span: 0.7, ease: 'out' },
      pan: { delay: 0.15, span: 0.6 },
    },
  },
}));
