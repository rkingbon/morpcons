/** @mc-source  Absolute Value: negative ↔ positive — two vertical bars clamp in around the x while its minus sign fades away. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const X = [15.5, 12];
const xs = { origin: X, positive: { x: -3.5 } };

export default registerMorpCon(defineMorpCon({
  name: 'absolute-value',
  title: 'Absolute Value',
  category: 'math',
  tier: 'paid',
  tags: ['absolute', 'modulus', 'magnitude', 'positive', 'bars'],
  states: ['negative', 'positive'],
  duration: 640,
  parts: {
    barL: { d: line(3, 4, 3, 20), positive: { x: 3.5 } },
    barR: { d: line(21, 4, 21, 20), positive: { x: -3.5 } },
    minus: { d: line(6.5, 12, 10, 12), origin: [8.25, 12], positive: { opacity: 0, scale: 0.2, x: 3 } },
    xa: { d: line(13, 9.5, 18, 14.5), ...xs },
    xb: { d: line(18, 9.5, 13, 14.5), ...xs },
  },
  timing: {
    minus: { span: 0.45, ease: 'in' },
    xa: { delay: 0.15, span: 0.6, ease: 'inOut' },
    xb: { delay: 0.15, span: 0.6, ease: 'inOut' },
    barL: { delay: 0.3, span: 0.7, ease: 'spring' },
    barR: { delay: 0.3, span: 0.7, ease: 'spring' },
  },
  transitions: {
    'positive>negative': { barL: { delay: 0, span: 0.5, ease: 'out' }, barR: { delay: 0, span: 0.5, ease: 'out' }, xa: { delay: 0.1, span: 0.6 }, xb: { delay: 0.1, span: 0.6 }, minus: { delay: 0.45, span: 0.55, ease: 'outBack' } },
  },
}));
