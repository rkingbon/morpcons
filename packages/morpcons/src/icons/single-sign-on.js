/** @mc-source  Single sign-on: idle → connected — the key's teeth swing out into branches and each one lights a dot. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const dot = (x, y) => ({ d: circle(x, y, 1), fill: 1, origin: [x, y], opacity: 0, scale: 0.3, connected: { opacity: 1, scale: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'single-sign-on',
  title: 'Single Sign-On',
  category: 'identity',
  tier: 'paid',
  tags: ['sso', 'single sign on', 'saml', 'oauth', 'enterprise', 'login'],
  states: ['idle', 'connected'],
  duration: 600,
  parts: {
    bow: { d: circle(6.5, 12, 4.5) },
    shaft: { d: line(11, 12, 21, 12), connected: { d: line(11, 12, 17, 12) } },
    t1: { d: line(16, 12, 16, 15.5), connected: { d: line(12.5, 12, 16.5, 6.5) } },
    t2: { d: line(19.5, 12, 19.5, 14.5), connected: { d: line(12.5, 12, 16.5, 17.5) } },
    d1: dot(18.5, 4.5),
    d2: dot(20, 12),
    d3: dot(18.5, 19.5),
  },
  transitions: {
    'idle>connected': {
      shaft: { span: 0.55 },
      t1: { span: 0.6, ease: 'outBack' },
      t2: { delay: 0.05, span: 0.6, ease: 'outBack' },
      d1: { delay: 0.45, span: 0.4, ease: 'outBack' },
      d2: { delay: 0.53, span: 0.4, ease: 'outBack' },
      d3: { delay: 0.6, span: 0.4, ease: 'outBack' },
    },
    'connected>idle': {
      d1: { span: 0.35 },
      d2: { span: 0.35 },
      d3: { span: 0.35 },
      shaft: { delay: 0.25, span: 0.75 },
      t1: { delay: 0.25, span: 0.75 },
      t2: { delay: 0.3, span: 0.7 },
    },
  },
}));
