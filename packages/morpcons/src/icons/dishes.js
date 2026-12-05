/** @mc-source  Dishes: dirty ↔ clean — the smudges in the plate wipe away stroke by stroke and a sparkle twinkles on the rim. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, sparkle } from '../shapes.js';

const C = [10.5, 13.5];

export default registerMorpCon(defineMorpCon({
  name: 'dishes',
  title: 'Dishes',
  category: 'household',
  tier: 'paid',
  tags: ['dishes', 'plates', 'wash', 'kitchen', 'clean'],
  states: ['dirty', 'clean'],
  duration: 600,
  parts: {
    plate: { d: circle(10.5, 13.5, 8) },
    well: { d: circle(10.5, 13.5, 4.5) },
    m0: { d: 'M 8.6 12.6 C 9.2 11.6 10.2 11.8 10.8 11.2', clean: { draw: 0, opacity: 0 } },
    m1: { d: 'M 10.2 15.6 C 10.8 14.6 11.8 14.8 12.4 14.2', clean: { draw: 0, opacity: 0 } },
    spark: { d: sparkle(19.2, 4.8, 2.8, 0.7), origin: [19.2, 4.8], fill: 1, scale: 0, opacity: 0, clean: { scale: 1, opacity: 1 } },
  },
  transitions: {
    'dirty>clean': {
      m0: { span: 0.45, ease: 'in' },
      m1: { delay: 0.2, span: 0.45, ease: 'in' },
      spark: { delay: 0.5, span: 0.5, ease: 'outBack', rotate: 0 },
    },
    'clean>dirty': { spark: { span: 0.4 }, m0: { delay: 0.3, span: 0.5 }, m1: { delay: 0.45, span: 0.5 } },
  },
}));
