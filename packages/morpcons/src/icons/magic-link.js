/** @mc-source  Magic link: idle → sent — the sparkle bursts and the envelope slides out to the right with speed lines. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect, sparkle } from '../shapes.js';

const away = { x: 4.5 };

export default registerMorpCon(defineMorpCon({
  name: 'magic-link',
  title: 'Magic Link',
  category: 'identity',
  tier: 'paid',
  tags: ['magic link', 'passwordless', 'email login', 'link', 'sign in', 'sparkle'],
  states: ['idle', 'sent'],
  revert: { sent: 1700 },
  duration: 600,
  parts: {
    env: { d: rect(2, 8.5, 15, 11, 2), sent: away },
    flap: { d: poly([2.5, 9.5], [9.5, 14.5], [16.5, 9.5]), sent: away },
    spark: { d: sparkle(19, 5, 3, 1), origin: [19, 5], sent: { scale: 1.5, rotate: 90, opacity: 0 } },
    w1: { d: line(2, 12, 2, 12), opacity: 0, sent: { d: line(2, 12, 4.5, 12), opacity: 1 } },
    w2: { d: line(3, 16, 3, 16), opacity: 0, sent: { d: line(3, 16, 4.5, 16), opacity: 1 } },
  },
  transitions: {
    'idle>sent': {
      spark: { span: 0.45, ease: 'out', pop: 0.2 },
      env: { delay: 0.25, span: 0.6, ease: 'outBack' },
      flap: { delay: 0.25, span: 0.6, ease: 'outBack' },
      w1: { delay: 0.45, span: 0.55, ease: 'out' },
      w2: { delay: 0.55, span: 0.45, ease: 'out' },
    },
    'sent>idle': {
      w1: { span: 0.35 },
      w2: { span: 0.35 },
      env: { delay: 0.1, span: 0.6 },
      flap: { delay: 0.1, span: 0.6 },
      spark: { delay: 0.5, span: 0.5, ease: 'outBack' },
    },
  },
}));
