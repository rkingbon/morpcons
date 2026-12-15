/** @mc-source  Sketch: blank ↔ sketched — a loose scribble draws across the spiral-bound pad. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const scribble = 'M 7.5 16 C 8.5 11.5 10 9.5 11 11.5 C 12 13.5 11.5 16 13 15.5 C 14.5 15 14.5 10.5 16.5 10';

export default registerMorpCon(defineMorpCon({
  name: 'sketch',
  title: 'Sketch',
  category: 'creative',
  tier: 'paid',
  tags: ['sketch', 'draw', 'doodle', 'pad'],
  states: ['blank', 'sketched'],
  duration: 560,
  parts: {
    pad: { d: rect(4, 4.5, 16, 17, 2.5) },
    ring1: { d: line(8.5, 2.5, 8.5, 6.5) },
    ring2: { d: line(12, 2.5, 12, 6.5) },
    ring3: { d: line(15.5, 2.5, 15.5, 6.5) },
    scribble: { d: scribble, draw: 0, sketched: { draw: 1 } },
  },
  transitions: {
    'blank>sketched': { scribble: { span: 1, ease: 'inOut' }, pad: { span: 0.5, pop: 0.04 } },
    'sketched>blank': { scribble: { span: 0.5, ease: 'in' } },
  },
}));
