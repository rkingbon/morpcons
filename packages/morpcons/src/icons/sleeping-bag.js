/** @mc-source  Sleeping Bag: rolled ↔ open — the rolled bundle turns upright, its spiral end becomes the hood and the strap becomes the zip. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'sleeping-bag',
  title: 'Sleeping Bag',
  category: 'outdoors',
  tier: 'paid',
  tags: ['sleeping', 'bag', 'camping', 'sleep', 'outdoor'],
  states: ['rolled', 'open'],
  duration: 640,
  parts: {
    body: { d: poly([16, 7], [5.5, 7], [5.5, 17], [16, 17]), open: { d: poly([7, 8.5], [8.5, 20.5], [15.5, 20.5], [17, 8.5]) } },
    cap: { d: circle(16, 12, 5), open: { d: circle(12, 8.5, 5) } },
    swirl: { d: circle(16, 12, 1.4), open: { d: circle(12, 8.5, 1.4) } },
    strap: { d: line(10, 7, 10, 17), open: { d: line(12, 12.5, 12, 19) } },
  },
  transitions: {
    'rolled>open': {
      body: { span: 0.85, ease: 'outBack' },
      cap: { span: 0.85, ease: 'outBack' },
      swirl: { delay: 0.1, span: 0.8, ease: 'outBack' },
      strap: { delay: 0.2, span: 0.8, ease: 'outBack' },
    },
    'open>rolled': {
      strap: { span: 0.8, ease: 'inOut' },
      swirl: { delay: 0.1, span: 0.8, ease: 'inOut' },
      body: { delay: 0.1, span: 0.9, ease: 'inOut' },
      cap: { delay: 0.1, span: 0.9, ease: 'inOut' },
    },
  },
}));
