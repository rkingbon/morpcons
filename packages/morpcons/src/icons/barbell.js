/** @mc-source  Barbell: empty ↔ loaded — plates slide onto both ends, then the bar bends under the weight. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'barbell',
  title: 'Barbell',
  category: 'fitness',
  tier: 'paid',
  tags: ['barbell', 'weightlifting', 'plates', 'gym', 'deadlift'],
  states: ['empty', 'loaded'],
  duration: 600,
  parts: {
    bar: { d: 'M 2 12 Q 12 12 22 12', loaded: { d: 'M 2 13.2 Q 12 10.8 22 13.2' } },
    plateL: { d: rect(4.5, 6, 3, 12, 1.2), origin: [6, 12], x: -5, opacity: 0, loaded: { x: 0, y: 0.4, rotate: -8, opacity: 1 } },
    plateR: { d: rect(16.5, 6, 3, 12, 1.2), origin: [18, 12], x: 5, opacity: 0, loaded: { x: 0, y: 0.4, rotate: 8, opacity: 1 } },
    collarL: { d: line(10, 10, 10, 14), x: -3.5, loaded: { x: -1, opacity: 0 } },
    collarR: { d: line(14, 10, 14, 14), x: 3.5, loaded: { x: 1, opacity: 0 } },
  },
  transitions: {
    'empty>loaded': {
      plateL: { span: 0.6, ease: 'out' },
      plateR: { span: 0.6, ease: 'out' },
      collarL: { delay: 0.3, span: 0.5, ease: 'out' },
      collarR: { delay: 0.3, span: 0.5, ease: 'out' },
      bar: { delay: 0.45, span: 0.55, ease: 'spring' },
    },
    'loaded>empty': {
      bar: { span: 0.45 },
      collarL: { span: 0.5 },
      collarR: { span: 0.5 },
      plateL: { delay: 0.3, span: 0.7, ease: 'in' },
      plateR: { delay: 0.3, span: 0.7, ease: 'in' },
    },
  },
}));
