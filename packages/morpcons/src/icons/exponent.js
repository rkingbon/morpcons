/** @mc-source  Exponent: base ↔ raised — a small 2 pops up to the top-right of the italic x, which grows slightly. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const TWO = 'M 15.5 5 C 15.6 2.8 19.6 2.6 19.6 5 C 19.6 6.6 16.8 7.8 15.5 10 L 20 10';

export default registerMorpCon(defineMorpCon({
  name: 'exponent',
  title: 'Exponent',
  category: 'math',
  tier: 'paid',
  tags: ['exponent', 'power', 'squared', 'superscript', 'index'],
  states: ['base', 'raised'],
  duration: 620,
  parts: {
    // italic x: a soft S-stroke crossed by a straight one
    xa: { d: 'M 6 8 C 9.5 7 10 10.5 12 13.5 C 14 16.5 14.5 18 18 17', origin: [12, 12.5], raised: { x: -2.5, y: 2, scale: 1.12 } },
    xb: { d: line(17, 8, 7, 17), origin: [12, 12.5], raised: { x: -2.5, y: 2, scale: 1.12 } },
    two: { d: TWO, origin: [17.5, 6.5], opacity: 0, scale: 0.2, y: 4, raised: { opacity: 1, scale: 1, y: 0 } },
  },
  timing: {
    xa: { span: 0.55, ease: 'outBack' },
    xb: { span: 0.55, ease: 'outBack' },
    two: { delay: 0.35, span: 0.65, ease: 'outBack' },
  },
}));
