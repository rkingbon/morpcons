/** @mc-source  Produce Scale: empty ↔ weighed — an apple lands in the pan, the pan dips and the dial needle swings over. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line, rect } from '../shapes.js';

const DIP = 1;
const pan = { weighed: { y: DIP } };
const N = [12, 19];

export default registerMorpCon(defineMorpCon({
  name: 'produce-scale',
  title: 'Produce Scale',
  category: 'retail',
  tier: 'paid',
  tags: ['scale', 'weigh', 'grocery', 'produce', 'kilograms'],
  states: ['empty', 'weighed'],
  duration: 900,
  parts: {
    body: { d: rect(4, 13, 16, 8.5, 2) },
    dial: { d: arc(12, 19, 3.5, 200, 340) },
    needle: { d: line(12, 19, 12, 16.2), origin: N, rotate: -55, weighed: { rotate: 40 } },
    pan: { d: 'M 3 8.5 L 21 8.5 Q 19.5 11.5 12 11.5 Q 4.5 11.5 3 8.5 Z M 12 11.5 L 12 13', ...pan },
    apple: { d: circle(12, 5.3, 2.6) + ' M 12 2.7 L 13 1.9', opacity: 0, y: -6, weighed: { opacity: 1, y: DIP } },
  },
  timing: {
    apple: { span: 0.4, ease: 'in' },
    pan: { delay: 0.35, span: 0.5, ease: 'spring' },
    needle: { delay: 0.35, span: 0.65, ease: 'spring' },
  },
  transitions: { 'weighed>empty': { apple: { delay: 0, span: 0.4, ease: 'out' }, pan: { delay: 0.2, span: 0.5 }, needle: { delay: 0.2, span: 0.6, ease: 'inOut' } } },
}));
