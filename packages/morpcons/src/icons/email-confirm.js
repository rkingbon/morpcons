/** @mc-source  Confirm Email: pending ↔ confirmed — the clock hands on the envelope's badge swing into a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'email-confirm',
  title: 'Confirm Email',
  category: 'identity',
  tier: 'paid',
  tags: ['confirm email', 'verify email', 'activation', 'signup', 'email', 'link'],
  states: ['pending', 'confirmed'],
  duration: 560,
  parts: {
    envelope: { d: 'M 21 9.5 L 21 6 A 2 2 0 0 0 19 4 L 5 4 A 2 2 0 0 0 3 6 L 3 16 A 2 2 0 0 0 5 18 L 10 18' },
    flap: { d: poly([3, 6.5], [12, 12], [21, 6.5]) },
    badge: { d: circle(17, 17, 4.5), origin: [17, 17] },
    // hour + minute hand: one bent stroke that straightens into a check
    hands: { d: poly([17, 14.5], [17, 17], [18.8, 18.2]), origin: [17, 17], confirmed: { d: poly([15, 17.2], [16.6, 18.8], [19.2, 15.6]) } },
  },
  transitions: {
    'pending>confirmed': {
      hands: { span: 0.75, ease: 'outBack' },
      badge: { delay: 0.5, span: 0.5, pop: 0.12 },
    },
    'confirmed>pending': { hands: { span: 0.7, ease: 'inOut' } },
  },
}));
