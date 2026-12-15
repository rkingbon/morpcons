/** @mc-source  Forbidden: allowed ↔ forbidden — the check fades out, a slash draws across the circle and the ring tightens around it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'forbidden',
  title: 'Forbidden',
  category: 'alerts',
  tier: 'paid',
  tags: ['forbidden', 'denied', '403', 'no access', 'prohibited', 'not allowed'],
  states: ['allowed', 'forbidden'],
  duration: 600,
  parts: {
    ring: { d: circle(12, 12, 9.5), forbidden: { d: circle(12, 12, 8.5) } },
    check: { d: poly([8, 12.3], [10.8, 15.1], [16.2, 9.5]), origin: [12, 12], forbidden: { opacity: 0, scale: 0.6, draw: 0 } },
    slash: { d: line(6, 6, 18, 18), draw: 0, opacity: 0, forbidden: { draw: 1, opacity: 1 } },
  },
  timing: {
    check: { span: 0.45, ease: 'in' },
    slash: { delay: 0.3, span: 0.6, ease: 'out' },
    ring: { delay: 0.4, span: 0.6, ease: 'outBack', pop: -0.06 },
  },
  transitions: {
    'forbidden>allowed': { slash: { delay: 0, span: 0.45, ease: 'in' }, ring: { delay: 0, span: 0.6, ease: 'outBack' }, check: { delay: 0.4, span: 0.6, ease: 'out' } },
  },
}));
