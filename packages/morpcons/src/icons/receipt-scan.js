/** @mc-source  Scan Receipt: idle ↔ scanned — a scan line sweeps down the receipt inside the frame and leaves a check where the lines were. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, polygon } from '../shapes.js';

const corners = 'M 2.5 7 L 2.5 4.5 A 2 2 0 0 1 4.5 2.5 L 7 2.5 M 17 2.5 L 19.5 2.5 A 2 2 0 0 1 21.5 4.5 L 21.5 7 M 21.5 17 L 21.5 19.5 A 2 2 0 0 1 19.5 21.5 L 17 21.5 M 7 21.5 L 4.5 21.5 A 2 2 0 0 1 2.5 19.5 L 2.5 17';

export default registerMorpCon(defineMorpCon({
  name: 'receipt-scan',
  title: 'Scan Receipt',
  category: 'money',
  tier: 'paid',
  tags: ['scan receipt', 'expense', 'capture', 'ocr', 'reimbursement'],
  states: ['idle', 'scanned'],
  revert: { scanned: 1800 },
  duration: 700,
  parts: {
    corners: { d: corners, origin: [12, 12] },
    paper: { d: polygon([7.5, 6], [16.5, 6], [16.5, 18.5], [14.25, 17.2], [12, 18.5], [9.75, 17.2], [7.5, 18.5]) },
    l1: { d: line(10, 9.5, 14, 9.5), scanned: { draw: 0 } },
    l2: { d: line(10, 13, 13, 13), scanned: { draw: 0 } },
    check: { d: poly([9.8, 12], [11.4, 13.6], [14.3, 10.5]), draw: 0, scanned: { draw: 1 } },
    beam: { d: line(4.5, 5, 19.5, 5), opacity: 0, scanned: { d: line(4.5, 19.5, 19.5, 19.5), opacity: 0 } },
  },
  transitions: {
    'idle>scanned': {
      beam: { span: 0.6, ease: 'inOut', flash: 1 },
      l1: { delay: 0.2, span: 0.2 }, l2: { delay: 0.35, span: 0.2 },
      check: { delay: 0.6, span: 0.4, ease: 'out', pop: 0.2 },
      corners: { delay: 0.6, span: 0.4, pop: 0.04 },
    },
    'scanned>idle': { check: { span: 0.35 }, l1: { delay: 0.3, span: 0.4 }, l2: { delay: 0.4, span: 0.4 } },
  },
}));
