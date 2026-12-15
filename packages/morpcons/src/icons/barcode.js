/** @mc-source  Barcode: idle ↔ scanned — a laser line sweeps down across the bars, settles through their middle and the bars flash. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const SCAN = line(2.5, 12, 21.5, 12);
const laser = { opacity: 0, y: -7, scanned: { opacity: 1, y: 0 } };
const bar = (d, extra = {}) => ({ d, mask: 'm', origin: [12, 12], ...extra });

export default registerMorpCon(defineMorpCon({
  name: 'barcode',
  title: 'Barcode',
  category: 'retail',
  tier: 'free',
  tags: ['barcode', 'scan', 'upc', 'product', 'sku'],
  states: ['idle', 'scanned'],
  duration: 640,
  parts: {
    m: { role: 'mask', d: SCAN, maskWidth: 2, ...laser },
    b1: bar(line(3.75, 5, 3.75, 19)),
    b2: bar(rect(7.25, 5, 1.5, 14), { fill: 1 }),
    b3: bar(line(12.25, 5, 12.25, 19)),
    b4: bar(rect(15.75, 5, 1, 14), { fill: 1 }),
    b5: bar(line(20.25, 5, 20.25, 19)),
    scan: { d: SCAN, ...laser },
  },
  timing: {
    m: { span: 0.65, ease: 'out' },
    scan: { span: 0.65, ease: 'out' },
    ...Object.fromEntries(['b1', 'b2', 'b3', 'b4', 'b5'].map((k, i) => [k, { delay: 0.5 + i * 0.025, span: 0.4, pop: 0.12 }])),
  },
  transitions: {
    'scanned>idle': {
      m: { delay: 0, span: 0.5, ease: 'in' },
      scan: { delay: 0, span: 0.5, ease: 'in' },
    },
  },
}));
