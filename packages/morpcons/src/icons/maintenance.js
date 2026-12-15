/** @mc-source  Maintenance: scheduled ↔ active — the wrench swings down across the small clock and starts turning back and forth while the clock waits underneath. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

// small open-end wrench drawn horizontally around the nut centre H (handle to the left)
const H = [17.2, 6.8];
const [hx, hy] = H;
const R = 3.2, s = 1.15, w = 1.05, L = 7.8;
const f = (n) => Math.round(n * 1000) / 1000;
const jx = Math.sqrt(R * R - s * s);
const hxw = Math.sqrt(R * R - w * w);
const wrench = [
  `M ${f(hx + jx)} ${f(hy - s)}`, `L ${f(hx + 0.6)} ${f(hy - s)}`, `L ${f(hx + 0.6)} ${f(hy + s)}`, `L ${f(hx + jx)} ${f(hy + s)}`,
  `A ${R} ${R} 0 0 1 ${f(hx - hxw)} ${f(hy + w)}`, `L ${f(hx - L)} ${f(hy + w)}`,
  `A ${w} ${w} 0 0 1 ${f(hx - L)} ${f(hy - w)}`, `L ${f(hx - hxw)} ${f(hy - w)}`,
  `A ${R} ${R} 0 0 1 ${f(hx + jx)} ${f(hy - s)}`, 'Z',
].join(' ');
const C = [8.5, 15.5];
const swing = { origin: H, rotate: -90, active: { rotate: -45 } };

export default registerMorpCon(defineMorpCon({
  name: 'maintenance',
  title: 'Maintenance',
  category: 'alerts',
  tier: 'paid',
  tags: ['maintenance', 'downtime', 'service', 'scheduled', 'repair', 'under construction'],
  states: ['scheduled', 'active'],
  duration: 640,
  parts: {
    m: { role: 'mask', d: wrench, fill: 1, maskWidth: 2.4, ...swing },
    face: { d: circle(C[0], C[1], 6), mask: 'm' },
    hands: { d: poly([8.5, 12.3], [8.5, 15.5], [10.5, 16.8]), origin: C, mask: 'm' },
    wrench: { d: wrench, ...swing },
  },
  loops: {
    active: (t) => {
      const r = 9 * Math.sin(t / 160);
      return { m: { rotate: r }, wrench: { rotate: r } };
    },
  },
  timing: {
    m: { span: 0.8, ease: 'outBack' },
    wrench: { span: 0.8, ease: 'outBack' },
  },
}));
