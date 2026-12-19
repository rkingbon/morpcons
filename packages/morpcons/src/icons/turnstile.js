/** @mc-source  Turnstile: locked ↔ open — the three-arm rotor turns on its post, swinging the barring arm out of the way as a pass arrow appears. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, polar, rect } from '../shapes.js';

const H = [9, 10];
const L = 8;
const ROTOR = [0, 120, 240].map((a) => `M ${H[0]} ${H[1]} L ${polar(H[0], H[1], L, a).join(' ')}`).join(' ');

export default registerMorpCon(defineMorpCon({
  name: 'turnstile',
  title: 'Turnstile',
  category: 'privacy',
  tier: 'paid',
  tags: ['turnstile', 'gate', 'access control', 'entry', 'barrier', 'station'],
  states: ['locked', 'open'],
  duration: 750,
  parts: {
    post: { d: rect(6.5, 13, 5, 8, 1) },
    base: { d: line(3, 21, 15, 21) },
    rotor: { d: ROTOR, origin: H, open: { rotate: 60 } },
    hub: { d: circle(9, 10, 1.6) },
    arrow: {
      d: poly([16, 14.5], [21, 17.5], [16, 20.5]),
      x: -3, opacity: 0, open: { x: 0, opacity: 1 },
    },
  },
  transitions: {
    'locked>open': { rotor: { span: 0.7, ease: 'outBack' }, arrow: { delay: 0.4, span: 0.6, ease: 'out' } },
    'open>locked': { arrow: { span: 0.4 }, rotor: { delay: 0.2, span: 0.8 } },
  },
}));
