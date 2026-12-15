/** @mc-source  Authenticator: idle → code — the shield on the phone screen gives way to a code and a draining countdown bar. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const shield = (s, cx, cy) => {
  const P = (x, y) => `${Math.round(((x - 12) * s + cx) * 1000) / 1000} ${Math.round(((y - 12) * s + cy) * 1000) / 1000}`;
  return `M ${P(12, 21.5)} C ${P(7.5, 20)} ${P(4, 17.5)} ${P(4, 12.5)} L ${P(4, 5.5)} C ${P(6.5, 5.5)} ${P(9.5, 4.5)} ${P(12, 2.5)} C ${P(14.5, 4.5)} ${P(17.5, 5.5)} ${P(20, 5.5)} L ${P(20, 12.5)} C ${P(20, 17.5)} ${P(16.5, 20)} ${P(12, 21.5)} Z`;
};
const xs = [8.5, 12, 15.5];
const digits = {};
xs.forEach((x, i) => {
  digits[`n${i}`] = { d: circle(x, 10.5, 0.5), fill: 1, origin: [x, 10.5], opacity: 0, scale: 0.3, code: { opacity: 1, scale: 1 } };
});

export default registerMorpCon(defineMorpCon({
  name: 'authenticator',
  title: 'Authenticator App',
  category: 'identity',
  tier: 'paid',
  tags: ['authenticator', 'totp', 'code generator', '2fa', 'app', 'mfa'],
  states: ['idle', 'code'],
  duration: 560,
  parts: {
    phone: { d: rect(5, 2, 14, 20, 3) },
    shield: { d: shield(0.45, 12, 12), origin: [12, 12], code: { opacity: 0, scale: 0.5 } },
    ...digits,
    track: { d: line(8.5, 15, 15.5, 15), opacity: 0, code: { opacity: 0.3 } },
    timer: { d: line(8.5, 15, 15.5, 15), draw: 0, code: { draw: 0.65 } },
  },
  transitions: {
    'idle>code': {
      shield: { span: 0.45, ease: 'in' },
      n0: { delay: 0.3, span: 0.45, ease: 'outBack' },
      n1: { delay: 0.4, span: 0.45, ease: 'outBack' },
      n2: { delay: 0.5, span: 0.45, ease: 'outBack' },
      track: { delay: 0.45, span: 0.55 },
      timer: { delay: 0.45, span: 0.55, ease: 'out' },
    },
    'code>idle': {
      n0: { span: 0.4 },
      n1: { span: 0.4 },
      n2: { span: 0.4 },
      timer: { span: 0.4 },
      track: { span: 0.4 },
      shield: { delay: 0.35, span: 0.65, ease: 'outBack' },
    },
  },
}));
