/** @mc-source  Readable Font: default ↔ readable — the serif A drops its serifs and opens up into a wider, sturdier sans letter. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'font-readable',
  title: 'Readable Font',
  category: 'inclusive',
  tier: 'paid',
  tags: ['dyslexia', 'readable font', 'font', 'legibility', 'reading', 'typeface'],
  states: ['default', 'readable'],
  duration: 520,
  parts: {
    letter: { d: poly([6, 20], [12, 3.5], [18, 20]), readable: { d: poly([4.5, 20], [12, 4], [19.5, 20]) } },
    bar: { d: line(8.4, 13.5, 15.6, 13.5), readable: { d: line(7.6, 15, 16.4, 15) } },
    serifL: { d: line(3.5, 20, 8.5, 20), origin: [6, 20], readable: { d: line(4.5, 20, 4.5, 20), opacity: 0 } },
    serifR: { d: line(15.5, 20, 20.5, 20), origin: [18, 20], readable: { d: line(19.5, 20, 19.5, 20), opacity: 0 } },
    serifT: { d: line(9.5, 3.5, 12, 3.5), readable: { d: line(12, 4, 12, 4), opacity: 0 } },
  },
  transitions: {
    'default>readable': {
      serifL: { span: 0.45 }, serifR: { span: 0.45 }, serifT: { span: 0.45 },
      letter: { delay: 0.25, span: 0.75, ease: 'outBack', pop: 0.04 }, bar: { delay: 0.25, span: 0.75, ease: 'outBack' },
    },
    'readable>default': {
      letter: { span: 0.6 }, bar: { span: 0.6 },
      serifL: { delay: 0.45, span: 0.55, ease: 'out' }, serifR: { delay: 0.45, span: 0.55, ease: 'out' }, serifT: { delay: 0.45, span: 0.55, ease: 'out' },
    },
  },
}));
