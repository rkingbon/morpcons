/** @mc-source  Session: active → expired — the timer ring drains around the user, the head empties and a slash cuts through. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line } from '../shapes.js';

const slash = line(4.5, 4.5, 19.5, 19.5);

export default registerMorpCon(defineMorpCon({
  name: 'session',
  title: 'Session',
  category: 'identity',
  tier: 'paid',
  tags: ['session', 'expired', 'timeout', 'signed out', 'login', 'activity'],
  states: ['active', 'expired'],
  duration: 620,
  parts: {
    gap: { role: 'mask', d: slash, maskWidth: 2.6, draw: 0, expired: { draw: 1 } },
    track: { d: arc(12, 12, 9.5, -90, 270), mask: 'gap', opacity: 0.25 },
    ring: { d: arc(12, 12, 9.5, -90, 270), mask: 'gap', expired: { draw: 0 } },
    head: { d: circle(12, 9.5, 3), mask: 'gap', fill: 1, expired: { fill: 0 } },
    body: { d: 'M 6.5 18.5 L 6.5 18 A 3 3 0 0 1 9.5 15 L 14.5 15 A 3 3 0 0 1 17.5 18 L 17.5 18.5', mask: 'gap' },
    slash: { d: slash, draw: 0, expired: { draw: 1 } },
  },
  transitions: {
    'active>expired': {
      ring: { span: 0.65, ease: 'inOut' },
      head: { delay: 0.4, span: 0.4 },
      gap: { delay: 0.55, span: 0.45, ease: 'out' },
      slash: { delay: 0.55, span: 0.45, ease: 'out' },
    },
    'expired>active': {
      slash: { span: 0.35 },
      gap: { span: 0.35 },
      head: { delay: 0.2, span: 0.4, pop: 0.15 },
      ring: { delay: 0.3, span: 0.7, ease: 'out' },
    },
  },
}));
