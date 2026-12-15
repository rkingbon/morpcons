/** @mc-source  Expiry: valid ↔ expired — the clock hand on the tag ticks round to twelve and an x badge stamps onto its corner. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polygon } from '../shapes.js';

const B = [17.5, 17.5];
const C = [10.8, 10.8];
const stamp = { origin: B, opacity: 0, scale: 1.6, expired: { opacity: 1, scale: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'expiry',
  title: 'Expiry',
  category: 'time',
  tier: 'paid',
  tags: ['expiry', 'expired', 'expiration', 'valid until', 'lapsed'],
  states: ['valid', 'expired'],
  duration: 680,
  parts: {
    m: { role: 'mask', d: circle(B[0], B[1], 4), fill: 1, maskWidth: 2.4, ...stamp },
    tag: { d: polygon([2.5, 2.5], [11.5, 2.5], [21, 12], [12, 21], [2.5, 11.5]), mask: 'm' },
    hole: { d: circle(6.2, 6.2, 0.2) },
    face: { d: circle(C[0], C[1], 3.6) },
    hand: { d: line(C[0], C[1], C[0], 8.6), origin: C, rotate: -110, expired: { rotate: 0 } },
    badge: { d: circle(B[0], B[1], 4), ...stamp },
    x1: { d: line(16, 16, 19, 19), ...stamp },
    x2: { d: line(19, 16, 16, 19), ...stamp },
  },
  timing: {
    hand: { span: 0.5, ease: 'spring' },
    m: { delay: 0.45, span: 0.55, ease: 'out' },
    badge: { delay: 0.45, span: 0.55, ease: 'out' },
    x1: { delay: 0.5, span: 0.5, ease: 'out' },
    x2: { delay: 0.55, span: 0.45, ease: 'out' },
  },
  transitions: {
    'expired>valid': { m: { delay: 0, span: 0.4, ease: 'in' }, badge: { delay: 0, span: 0.4, ease: 'in' }, x1: { delay: 0, span: 0.4, ease: 'in' }, x2: { delay: 0, span: 0.4, ease: 'in' }, hand: { delay: 0.3, span: 0.7, ease: 'inOut' } },
  },
}));
