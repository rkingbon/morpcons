/** @mc-source  Savings Jar: empty ↔ full — a coin drops in from under the lid, a second follows, and the jar bobs as they land. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, rect } from '../shapes.js';

const jar = 'M 7.5 6.5 L 7.5 7.5 C 5.8 8.6 5 10 5 12 L 5 18.5 A 2.5 2.5 0 0 0 7.5 21 L 16.5 21 A 2.5 2.5 0 0 0 19 18.5 L 19 12 C 19 10 18.2 8.6 16.5 7.5 L 16.5 6.5';
const cut = { mask: 'neck' };

export default registerMorpCon(defineMorpCon({
  name: 'savings-jar',
  title: 'Savings Jar',
  category: 'money',
  tier: 'free',
  tags: ['savings', 'jar', 'save', 'piggy', 'goal'],
  states: ['empty', 'full'],
  duration: 640,
  parts: {
    // Everything above the jar's neck is cut away, so the coin appears from under the lid.
    neck: { role: 'mask', d: rect(-6, -6, 36, 12.5), fill: 1 },
    lid: { d: rect(6.5, 3, 11, 3.5, 1.2) },
    jar: { d: jar },
    coin: { d: circle(12, 3, 3), ...cut, full: { d: circle(12, 15, 3) } },
    mark: { d: 'M 12 -1.5 L 12 1.5', ...cut, full: { d: 'M 12 13.5 L 12 16.5' } },
  },
  transitions: {
    'empty>full': {
      coin: { span: 0.75, ease: 'spring' },
      mark: { span: 0.75, ease: 'spring' },
      jar: { delay: 0.35, span: 0.4, hop: 0.8 },
      lid: { delay: 0.35, span: 0.4, hop: 0.8 },
    },
    'full>empty': { coin: { span: 0.6, ease: 'in' }, mark: { span: 0.6, ease: 'in' } },
  },
}));
