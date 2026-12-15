/** @mc-source  License Plate: idle ↔ scanned — a scan line sweeps across the plate and corner brackets lock on around it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const corners = [
  [[2, 7.5], [2, 5], [4.5, 5], -1, -1],
  [[19.5, 5], [22, 5], [22, 7.5], 1, -1],
  [[22, 16.5], [22, 19], [19.5, 19], 1, 1],
  [[4.5, 19], [2, 19], [2, 16.5], -1, 1],
];

export default registerMorpCon(defineMorpCon({
  name: 'license-plate',
  title: 'License Plate',
  category: 'vehicles',
  tier: 'paid',
  tags: ['license', 'plate', 'number', 'registration', 'anpr'],
  states: ['idle', 'scanned'],
  duration: 700,
  parts: {
    plate: { d: rect(4, 8, 16, 8, 1.5) },
    boltL: { d: circle(6.5, 10, 0.2) },
    boltR: { d: circle(17.5, 10, 0.2) },
    textA: { d: line(7, 13, 10.5, 13) },
    textB: { d: line(13.5, 13, 17, 13) },
    // The beam ends invisible at the far edge; `flash` makes it visible during the sweep only.
    scan: { d: line(4, 6.5, 4, 17.5), opacity: 0, scanned: { d: line(20, 6.5, 20, 17.5), opacity: 0 } },
    ...Object.fromEntries(corners.map(([a, b, c, dx, dy], i) => [`c${i}`, {
      d: poly(a, b, c), opacity: 0, x: dx * 1.2, y: dy * 1.2, scanned: { opacity: 1, x: 0, y: 0 },
    }])),
  },
  transitions: {
    'idle>scanned': {
      scan: { span: 0.6, ease: 'inOut', flash: 1 },
      ...Object.fromEntries(corners.map((_, i) => [`c${i}`, { delay: 0.55, span: 0.45, ease: 'outBack' }])),
    },
    'scanned>idle': Object.fromEntries(corners.map((_, i) => [`c${i}`, { span: 0.4 }])),
  },
}));
