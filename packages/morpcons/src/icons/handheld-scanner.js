/** @mc-source  Handheld Scanner: idle → scanned — the trigger pulls back and a fan of beam lines flashes out of the head. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

const beams = [[21, 3.5], [21, 11.5]];

export default registerMorpCon(defineMorpCon({
  name: 'handheld-scanner',
  title: 'Handheld Scanner',
  category: 'shipping',
  tier: 'paid',
  tags: ['scanner', 'barcode gun', 'warehouse', 'scan', 'logistics'],
  states: ['idle', 'scanned'],
  duration: 520,
  parts: {
    gun: { d: polygon([3, 4.5], [13.5, 4.5], [16, 6], [16, 9], [13.5, 10.5], [10, 10.5], [8.5, 20], [4.5, 20], [5.5, 10.5], [3, 10.5]) },
    trigger: { d: line(10.5, 10, 11.5, 13.5), origin: [10.5, 10], scanned: { rotate: 20 } },
    ...Object.fromEntries(beams.map(([x, y], i) => [`b${i}`, { d: line(17.5, 7.5, 17.5, 7.5), opacity: 0, scanned: { d: line(17.5, 7.5, x, y), opacity: 1 } }])),
    scan: { d: line(21, 7.5, 21, 7.5), opacity: 0, scanned: { d: line(21, 3.5, 21, 11.5), opacity: 1 } },
  },
  transitions: {
    'idle>scanned': {
      scan: { delay: 0.45, span: 0.4, ease: 'out' },
      trigger: { span: 0.3, ease: 'out' },
      ...Object.fromEntries(beams.map((_, i) => [`b${i}`, { delay: 0.25, span: 0.5, ease: 'out', flash: 0.5 }])),
    },
    'scanned>idle': { scan: { span: 0.3 }, ...Object.fromEntries(beams.map((_, i) => [`b${i}`, { span: 0.35 }])), trigger: { delay: 0.2, span: 0.5, ease: 'outBack' } },
  },
}));
