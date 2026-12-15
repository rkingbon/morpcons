/** @mc-source  Security key: idle → tapped — the touch pad lights up and a ripple pulses out from the tap. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const PAD = [12, 15];

export default registerMorpCon(defineMorpCon({
  name: 'security-key',
  title: 'Security Key',
  category: 'identity',
  tier: 'paid',
  tags: ['security key', 'yubikey', 'hardware key', 'fido', 'u2f', 'usb'],
  states: ['idle', 'tapped'],
  revert: { tapped: 1500 },
  duration: 560,
  parts: {
    plug: { d: rect(8.5, 2, 7, 5.5, 1) },
    pins: { d: line(11, 4.5, 13, 4.5) },
    body: { d: rect(6, 7.5, 12, 14.5, 3) },
    pad: { d: circle(12, 15, 2.5), origin: PAD, tapped: { fill: 1 } },
    ripple: { d: circle(12, 15, 2.5), origin: PAD, opacity: 0, tapped: { d: circle(12, 15, 4.5) } },
  },
  transitions: {
    'idle>tapped': {
      pad: { span: 0.45, ease: 'out', pop: 0.25 },
      ripple: { delay: 0.2, span: 0.8, flash: 1, ease: 'out' },
    },
    'tapped>idle': { pad: { span: 0.6 } },
  },
}));
