/** @mc-source  Verified badge — the rosette pops and fills, a check is cut out of it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly, polar } from '../shapes.js';

// eight-scallop rosette: points on a circle joined by outward-bulging arcs
const f = (v) => Math.round(v * 1000) / 1000;
const pts = Array.from({ length: 8 }, (_, i) => polar(12, 12, 8.3, -90 + 22.5 + i * 45));
const badge =
  `M ${f(pts[0][0])} ${f(pts[0][1])} ` +
  pts.map((_, i) => {
    const [x, y] = pts[(i + 1) % 8];
    return `A 3.9 3.9 0 0 1 ${f(x)} ${f(y)}`;
  }).join(' ') +
  ' Z';
const check = poly([8.5, 12], [11, 14.5], [15.5, 10]);

export default registerMorpCon(defineMorpCon({
  name: 'verified',
  title: 'Verified',
  category: 'security',
  tier: 'paid',
  tags: ['verified', 'badge', 'check', 'approved', 'certified', 'trusted', 'official', 'seal'],
  states: ['idle', 'verified'],
  duration: 560,
  parts: {
    cut: { role: 'mask', d: check, maskWidth: 1, draw: 0, verified: { draw: 1 } },
    badge: { d: badge, mask: 'cut', verified: { fill: 1 } },
  },
  transitions: {
    'idle>verified': { badge: { span: 0.65, ease: 'outBack', pop: 0.12 }, cut: { delay: 0.45, span: 0.55, ease: 'out' } },
    'verified>idle': { cut: { span: 0.35 }, badge: { delay: 0.2, span: 0.8 } },
  },
}));
