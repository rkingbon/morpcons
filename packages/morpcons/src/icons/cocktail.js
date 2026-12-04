/** @mc-source  Cocktail: plain ↔ garnished — a lime wedge drops onto the rim and a straw slides in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'cocktail',
  title: 'Cocktail',
  category: 'food',
  tier: 'paid',
  tags: ['cocktail', 'martini', 'bar', 'drink', 'happy-hour'],
  states: ['plain', 'garnished'],
  duration: 600,
  parts: {
    glass: { d: 'M 3.5 5 L 20.5 5 L 12 13.5 Z' },
    stem: { d: line(12, 13.5, 12, 20.5) },
    base: { d: line(8, 20.5, 16, 20.5) },
    lime: { d: 'M 14.5 5 A 3 3 0 0 1 20.5 5 Z', origin: [17.5, 5], opacity: 0, y: -5, garnished: { opacity: 1, y: 0 } },
    straw: { d: line(10, 9, 6.5, 2), opacity: 0, x: -1.75, y: -3.5, garnished: { opacity: 1, x: 0, y: 0 } },
  },
  transitions: {
    'plain>garnished': {
      lime: { span: 0.6, ease: 'spring' },
      straw: { delay: 0.4, span: 0.6, ease: 'out' },
    },
    'garnished>plain': {
      straw: { span: 0.5 },
      lime: { delay: 0.25, span: 0.6, ease: 'in' },
    },
  },
}));
