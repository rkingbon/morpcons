/** @mc-source  Trusted device: untrusted → trusted — the shield badge on the laptop pops, fills and has a check cut out of it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const C = [17.5, 16];
const shield = (s, cx, cy) => {
  const P = (x, y) => `${Math.round(((x - 12) * s + cx) * 1000) / 1000} ${Math.round(((y - 12) * s + cy) * 1000) / 1000}`;
  return `M ${P(12, 21.5)} C ${P(7.5, 20)} ${P(4, 17.5)} ${P(4, 12.5)} L ${P(4, 5.5)} C ${P(6.5, 5.5)} ${P(9.5, 4.5)} ${P(12, 2.5)} C ${P(14.5, 4.5)} ${P(17.5, 5.5)} ${P(20, 5.5)} L ${P(20, 12.5)} C ${P(20, 17.5)} ${P(16.5, 20)} ${P(12, 21.5)} Z`;
};
const badge = shield(0.44, ...C);
const check = poly([15.6, 16], [17, 17.4], [19.4, 15]);

export default registerMorpCon(defineMorpCon({
  name: 'device-trust',
  title: 'Trusted Device',
  category: 'identity',
  tier: 'paid',
  tags: ['trusted device', 'remember device', 'device', 'security', 'known', 'laptop'],
  states: ['untrusted', 'trusted'],
  duration: 540,
  parts: {
    room: { role: 'mask', d: badge, fill: 1, maskWidth: 2.6, origin: C },
    lid: { d: rect(3, 4, 16, 11, 2), mask: 'room' },
    base: { d: line(2, 19, 14, 19), mask: 'room' },
    cut: { role: 'mask', d: check, maskWidth: 0.9, draw: 0, trusted: { draw: 1 } },
    badge: { d: badge, mask: 'cut', origin: C, trusted: { fill: 1 } },
  },
  transitions: {
    'untrusted>trusted': { badge: { span: 0.6, ease: 'out', pop: 0.15 }, cut: { delay: 0.45, span: 0.55, ease: 'out' } },
    'trusted>untrusted': { cut: { span: 0.35 }, badge: { delay: 0.2, span: 0.8 } },
  },
}));
