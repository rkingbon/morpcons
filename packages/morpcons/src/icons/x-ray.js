/** @mc-source  X-Ray: idle ↔ scanning — a scan line rises from the bottom of the film and sweeps the ribs, lighting each as it passes. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const rib = (y, w) => `M ${12 - w} ${y + 1.5} Q 12 ${y - 1.5} ${12 + w} ${y + 1.5}`;
const ribs = { r1: [6.5, 5], r2: [10, 5.5], r3: [13.5, 4.5] };
const SCAN_Y = 18;

export default registerMorpCon(defineMorpCon({
  name: 'x-ray',
  title: 'X-Ray',
  category: 'health',
  tier: 'paid',
  tags: ['xray', 'scan', 'radiology', 'imaging', 'ribs'],
  states: ['idle', 'scanning'],
  duration: 520,
  parts: {
    frame: { d: rect(3, 3, 18, 18, 3) },
    spine: { d: line(12, 6, 12, 15.5) },
    ...Object.fromEntries(Object.entries(ribs).map(([k, [y, w]]) => [k, { d: rib(y, w) }])),
    scan: { d: line(6.5, SCAN_Y, 17.5, SCAN_Y), draw: 0, scanning: { draw: 1 } },
  },
  loops: {
    scanning: (t) => {
      const p = (t % 2000) / 2000;
      const y = -12 * Math.sin(p * Math.PI); // up to the top and back down
      const lit = (ry) => 0.45 + 0.55 * Math.max(0, 1 - Math.abs(SCAN_Y + y - ry) / 2.5);
      const fade = Math.min(1, Math.sin(p * Math.PI) * 6); // ribs dim only while the beam is up
      const rib = (ry) => ({ opacity: 1 - fade * (1 - lit(ry)) });
      return { scan: { y }, r1: rib(ribs.r1[0] + 0.5), r2: rib(ribs.r2[0] + 0.5), r3: rib(ribs.r3[0] + 0.5) };
    },
  },
  transitions: {
    'idle>scanning': { scan: { span: 0.6, ease: 'out' } },
    'scanning>idle': { scan: { span: 0.4 } },
  },
}));
