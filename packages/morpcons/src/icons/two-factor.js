/** @mc-source  Two-factor: off ↔ on — a shield slides up the phone screen, fills and has a check cut out of it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

// shield.js outline scaled around its centre
const shield = (s, cx, cy) => {
  const P = (x, y) => `${Math.round(((x - 12) * s + cx) * 1000) / 1000} ${Math.round(((y - 12) * s + cy) * 1000) / 1000}`;
  return `M ${P(12, 21.5)} C ${P(7.5, 20)} ${P(4, 17.5)} ${P(4, 12.5)} L ${P(4, 5.5)} C ${P(6.5, 5.5)} ${P(9.5, 4.5)} ${P(12, 2.5)} C ${P(14.5, 4.5)} ${P(17.5, 5.5)} ${P(20, 5.5)} L ${P(20, 12.5)} C ${P(20, 17.5)} ${P(16.5, 20)} ${P(12, 21.5)} Z`;
};
const check = poly([10, 11.5], [11.5, 13], [14, 10.5]);

export default registerMorpCon(defineMorpCon({
  name: 'two-factor',
  title: 'Two-Factor Auth',
  category: 'identity',
  tier: 'free',
  tags: ['2fa', 'two factor', 'mfa', 'authentication', 'security', 'phone'],
  states: ['off', 'on'],
  duration: 540,
  parts: {
    phone: { d: rect(5, 2, 14, 20, 3) },
    bar: { d: line(10.5, 18.5, 13.5, 18.5) },
    cut: { role: 'mask', d: check, maskWidth: 0.9, draw: 0, on: { draw: 1 } },
    shield: { d: shield(0.42, 12, 11), mask: 'cut', origin: [12, 11], y: 3, opacity: 0, on: { y: 0, opacity: 1, fill: 1 } },
  },
  transitions: {
    'off>on': { shield: { span: 0.65, ease: 'outBack' }, cut: { delay: 0.5, span: 0.5, ease: 'out' }, phone: { delay: 0.55, span: 0.45, pop: 0.04 } },
    'on>off': { cut: { span: 0.35 }, shield: { delay: 0.2, span: 0.8, ease: 'in' } },
  },
}));
