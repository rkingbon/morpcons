/** @mc-source  Approved File: pending ↔ approved — the dashed badge on the page closes into a ring and a check draws inside. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc as arcPath, circle, poly } from '../shapes.js';

const C = [17, 17];
const seg = (a) => ({ d: arcPath(...C, 4, a + 10, a + 55), approved: { d: arcPath(...C, 4, a, a + 90) } });

export default registerMorpCon(defineMorpCon({
  name: 'file-check',
  title: 'Approved File',
  category: 'documents',
  tier: 'free',
  tags: ['approved', 'verified', 'reviewed', 'accepted', 'done'],
  states: ['pending', 'approved'],
  duration: 560,
  parts: {
    m: { role: 'mask', d: circle(...C, 4), fill: 1, maskWidth: 2.4 },
    page: { d: 'M 14 3 L 7 3 A 2 2 0 0 0 5 5 L 5 19 A 2 2 0 0 0 7 21 L 17 21 A 2 2 0 0 0 19 19 L 19 8 Z', mask: 'm' },
    fold: { d: 'M 14 3 L 14 6.5 A 1.5 1.5 0 0 0 15.5 8 L 19 8' },
    a1: seg(-90),
    a2: seg(0),
    a3: seg(90),
    a4: seg(180),
    check: { d: poly([15.2, 17.1], [16.5, 18.4], [18.9, 15.8]), draw: 0, approved: { draw: 1 } },
  },
  timing: { check: { delay: 0.4, span: 0.6, ease: 'out' } },
}));
