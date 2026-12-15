/** @mc-source  Trusted Sender: trusted ↔ blocked — the corner badge flips from a checked shield to a slashed circle. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const B = [18, 17];
const out = { origin: B, blocked: { opacity: 0, rotate: 90, scale: 0.6 } };
const inn = { origin: B, opacity: 0, rotate: -90, scale: 0.6, blocked: { opacity: 1, rotate: 0, scale: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'sender-trust',
  title: 'Trusted Sender',
  category: 'inbox',
  tier: 'paid',
  tags: ['trusted sender', 'safe sender', 'block sender', 'allow', 'whitelist', 'email'],
  states: ['trusted', 'blocked'],
  duration: 600,
  parts: {
    m: { role: 'mask', d: circle(B[0], B[1], 4.3), fill: 1, maskWidth: 2.4 },
    body: { d: rect(2, 4, 16, 13, 2), mask: 'm' },
    flap: { d: poly([2, 7], [10, 12], [18, 7]), mask: 'm' },
    shield: { d: 'M 18 12.6 L 21.8 14 L 21.8 16.8 C 21.8 19.4 18 21.4 18 21.4 C 18 21.4 14.2 19.4 14.2 16.8 L 14.2 14 Z', ...out },
    check: { d: poly([16.4, 17], [17.6, 18.2], [19.7, 15.9]), ...out },
    ring: { d: circle(B[0], B[1], 4), ...inn },
    slash: { d: line(15.2, 19.8, 20.8, 14.2), ...inn },
  },
  transitions: {
    'trusted>blocked': {
      shield: { span: 0.5, ease: 'in' }, check: { span: 0.5, ease: 'in' },
      ring: { delay: 0.45, span: 0.55, ease: 'outBack' }, slash: { delay: 0.45, span: 0.55, ease: 'outBack' },
    },
    'blocked>trusted': {
      ring: { span: 0.5, ease: 'in' }, slash: { span: 0.5, ease: 'in' },
      shield: { delay: 0.45, span: 0.55, ease: 'outBack' }, check: { delay: 0.45, span: 0.55, ease: 'outBack' },
    },
  },
}));
