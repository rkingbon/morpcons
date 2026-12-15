/** @mc-source  Package Protection: unprotected → protected — a shield outline draws closed around the box and its tape turns into a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly, rect } from '../shapes.js';

const shield = 'M 12 2.5 L 20 5.5 L 20 11 C 20 16 16.5 19.5 12 21.5 C 7.5 19.5 4 16 4 11 L 4 5.5 Z';

export default registerMorpCon(defineMorpCon({
  name: 'package-protection',
  title: 'Package Protection',
  category: 'shipping',
  tier: 'paid',
  tags: ['protection', 'shipping insurance', 'secure', 'guarantee', 'covered'],
  states: ['unprotected', 'protected'],
  duration: 680,
  parts: {
    shield: { d: shield, draw: 0, protected: { draw: 1 } },
    box: { d: rect(7, 7.5, 10, 9, 1.2) },
    tape: { d: poly([9.5, 12], [11.5, 12], [14.5, 12]), protected: { d: poly([9.5, 12], [11.3, 13.8], [14.5, 10.5]) } },
  },
  transitions: {
    'unprotected>protected': { shield: { span: 0.7, ease: 'inOut' }, tape: { delay: 0.55, span: 0.45, ease: 'outBack' }, box: { delay: 0.6, span: 0.35, pop: 0.08 } },
    'protected>unprotected': { tape: { span: 0.4 }, shield: { delay: 0.2, span: 0.7, ease: 'inOut' } },
  },
}));
