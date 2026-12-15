/** @mc-source  Passkey: idle → created — the key's bow rises into a person's head, the shaft stands up as a small key beside them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'passkey',
  title: 'Passkey',
  category: 'identity',
  tier: 'free',
  tags: ['passkey', 'webauthn', 'passwordless', 'sign in', 'key', 'security'],
  states: ['idle', 'created'],
  duration: 560,
  parts: {
    bow: { d: circle(7, 12, 4.5), created: { d: circle(8.5, 7.5, 3.5) } },
    shoulders: { d: arc(8.5, 21, 6, 180, 360), draw: 0, created: { draw: 1 } },
    shaft: { d: line(11.5, 12, 21, 12), created: { d: line(18.5, 11, 18.5, 21) } },
    t1: { d: line(16, 12, 16, 15.5), created: { d: line(18.5, 15, 21, 15) } },
    t2: { d: line(19.5, 12, 19.5, 14.5), created: { d: line(18.5, 18.5, 21, 18.5) } },
    head: { d: circle(18.5, 7.5, 2.5), origin: [18.5, 7.5], draw: 0, scale: 0.4, created: { draw: 1, scale: 1 } },
  },
  transitions: {
    'idle>created': {
      bow: { span: 0.7, ease: 'outBack' },
      shaft: { span: 0.7 },
      t1: { delay: 0.1, span: 0.7 },
      t2: { delay: 0.15, span: 0.7 },
      shoulders: { delay: 0.45, span: 0.55, ease: 'out' },
      head: { delay: 0.5, span: 0.5, ease: 'outBack', pop: 0.15 },
    },
    'created>idle': {
      head: { span: 0.4 },
      shoulders: { span: 0.4 },
      bow: { delay: 0.2, span: 0.8, ease: 'outBack' },
      shaft: { delay: 0.2, span: 0.8 },
      t1: { delay: 0.25, span: 0.75 },
      t2: { delay: 0.3, span: 0.7 },
    },
  },
}));
