/** @mc-source  Captcha: unchecked → verifying → verified — the box curls into a spinning ring, then squares up again around a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly, rect } from '../shapes.js';

const box = rect(3, 3, 18, 18, 3);
const ring = rect(4, 4, 16, 16, 8);

export default registerMorpCon(defineMorpCon({
  name: 'captcha',
  title: 'Captcha',
  category: 'identity',
  tier: 'free',
  tags: ['captcha', 'recaptcha', 'human check', 'bot', 'verify', 'robot'],
  states: ['unchecked', 'verifying', 'verified'],
  duration: 520,
  parts: {
    box: { d: box, verifying: { d: ring, draw: 0.72 }, verified: { d: box, draw: 1 } },
    check: { d: poly([7.5, 12.3], [10.6, 15.4], [16.5, 9.2]), draw: 0, verified: { draw: 1 } },
  },
  loops: {
    verifying: (t) => ({ box: { rotate: (t / 2.6) % 360 } }),
  },
  transitions: {
    'unchecked>verifying': { box: { ease: 'inOut' } },
    'verifying>verified': { box: { span: 0.6, ease: 'out' }, check: { delay: 0.45, span: 0.55, ease: 'out', pop: 0.15 } },
    'verified>unchecked': { check: { span: 0.5 } },
  },
}));
