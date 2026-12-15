/** @mc-source  Password reset: forgot → reset — the circular arrow closes into a ring and the masked dots become a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, arcHead, circle, poly } from '../shapes.js';

const xs = [8, 12, 16];
const dots = {};
xs.forEach((x, i) => {
  dots[`dot${i}`] = { d: circle(x, 12, 1), fill: 1, origin: [x, 12], reset: { scale: 0.2, opacity: 0 } };
});

export default registerMorpCon(defineMorpCon({
  name: 'password-reset',
  title: 'Password Reset',
  category: 'identity',
  tier: 'free',
  tags: ['reset password', 'forgot password', 'recover', 'credentials', 'change', 'account'],
  states: ['forgot', 'reset'],
  revert: { reset: 1700 },
  duration: 600,
  parts: {
    ring: { d: arc(12, 12, 9, -50, 250), reset: { d: arc(12, 12, 9, -90, 270) } },
    head: { d: arcHead(12, 12, 9, 250), reset: { d: arcHead(12, 12, 9, 270), opacity: 0 } },
    ...dots,
    check: { d: poly([8, 12.3], [10.8, 15], [16, 9.5]), draw: 0, reset: { draw: 1 } },
  },
  transitions: {
    'forgot>reset': {
      ring: { span: 0.6, ease: 'inOut' },
      head: { span: 0.6, ease: 'inOut' },
      dot0: { delay: 0.1, span: 0.35, ease: 'in' },
      dot1: { delay: 0.17, span: 0.35, ease: 'in' },
      dot2: { delay: 0.24, span: 0.35, ease: 'in' },
      check: { delay: 0.5, span: 0.5, ease: 'out', pop: 0.15 },
    },
    'reset>forgot': {
      check: { span: 0.35 },
      ring: { delay: 0.1, span: 0.7 },
      head: { delay: 0.1, span: 0.7 },
      dot0: { delay: 0.35, span: 0.45, ease: 'outBack' },
      dot1: { delay: 0.45, span: 0.45, ease: 'outBack' },
      dot2: { delay: 0.55, span: 0.45, ease: 'outBack' },
    },
  },
}));
