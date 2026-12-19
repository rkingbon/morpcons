/** @mc-source  Ring Light: off ↔ on — the ring on its stand glows with rays and a phone mount pops into the centre. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar, rect } from '../shapes.js';

const C = [12, 9.5];
const ray = (deg) => line(...polar(C[0], C[1], 8.6, deg), ...polar(C[0], C[1], 10, deg));
const glow = { origin: C, opacity: 0, scale: 0.85, on: { opacity: 1, scale: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'ring-light',
  title: 'Ring Light',
  category: 'camera',
  tier: 'paid',
  tags: ['ring', 'light', 'selfie', 'lighting'],
  states: ['off', 'on'],
  duration: 640,
  parts: {
    ring: { d: circle(C[0], C[1], 6.5), origin: C },
    stand: { d: line(12, 16, 12, 21) },
    foot: { d: line(8.5, 21, 15.5, 21) },
    rays: { d: [-145, -35, 35, 145].map(ray).join(' '), ...glow },
    phone: { d: rect(10, 6.2, 4, 6.6, 1), origin: C, opacity: 0, scale: 0, on: { opacity: 1, scale: 1 } },
  },
  timing: { rays: { span: 0.6, ease: 'out' }, phone: { delay: 0.3, span: 0.7, ease: 'outBack' } },
  transitions: {
    'off>on': { ring: { pop: 0.08 } },
    'on>off': { phone: { delay: 0, span: 0.5 }, rays: { delay: 0.3, span: 0.5 } },
  },
}));
