/** @mc-source  Compliance: pending ↔ compliant — the rosette's dashed scallops close into a solid edge and a check stamps in the middle. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly, polar } from '../shapes.js';

const C = [12, 9.5];
const R = 6.4;
const r = (n) => Math.round(n * 1000) / 1000;
const rosette = (k) => Array.from({ length: 8 }, (_, i) => {
  const mid = -90 + 22.5 + i * 45;
  const half = 22.5 * k;
  const [x0, y0] = polar(C[0], C[1], R, mid - half);
  const [x1, y1] = polar(C[0], C[1], R, mid + half);
  const rb = Math.hypot(x1 - x0, y1 - y0) * 0.62;
  return `M ${r(x0)} ${r(y0)} A ${r(rb)} ${r(rb)} 0 0 1 ${r(x1)} ${r(y1)}`;
}).join(' ');

export default registerMorpCon(defineMorpCon({
  name: 'compliance',
  title: 'Compliance',
  category: 'privacy',
  tier: 'paid',
  tags: ['compliance', 'gdpr', 'hipaa', 'soc2', 'certified', 'regulation'],
  states: ['pending', 'compliant'],
  duration: 600,
  parts: {
    ring: { d: rosette(0.5), origin: C, rotate: -12, compliant: { d: rosette(1), rotate: 0 } },
    ribbon: { d: poly([8.6, 15.4], [7.5, 21.5], [10.2, 20.2], [12, 21.8], [13.8, 20.2], [16.5, 21.5], [15.4, 15.4]) },
    check: { d: poly([9.3, 9.6], [11.2, 11.5], [14.8, 7.9]), origin: C, draw: 0, scale: 1.4, compliant: { draw: 1, scale: 1 } },
  },
  transitions: {
    'pending>compliant': { ring: { span: 0.6, ease: 'out' }, check: { delay: 0.45, span: 0.55, ease: 'outBack' } },
    'compliant>pending': { check: { span: 0.4, ease: 'in' }, ring: { delay: 0.2, span: 0.7 } },
  },
}));
