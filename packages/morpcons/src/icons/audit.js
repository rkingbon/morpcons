/** @mc-source  Audit: idle → audited — the magnifier slides down the ledger page, and the top line it passed turns into a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const lens = (cy) => circle(15.5, cy, 3.5);
const handle = (cy) => line(18, cy + 2.5, 20.5, cy + 5);

export default registerMorpCon(defineMorpCon({
  name: 'audit',
  title: 'Audit',
  category: 'money',
  tier: 'paid',
  tags: ['audit', 'review', 'compliance', 'inspect', 'accounting'],
  states: ['idle', 'audited'],
  duration: 620,
  parts: {
    cut: { role: 'mask', d: lens(7.5), fill: 1, maskWidth: 2, audited: { d: lens(14.5) } },
    page: { d: rect(3, 3, 13, 18, 2), mask: 'cut' },
    l1: { d: poly([6.5, 8], [8.5, 8], [11.5, 8]), mask: 'cut', audited: { d: poly([6.5, 8.2], [8.3, 10], [11.8, 6.5]) } },
    l2: { d: line(6.5, 12, 11, 12), mask: 'cut' },
    l3: { d: line(6.5, 16, 11, 16), mask: 'cut' },
    lens: { d: lens(7.5), audited: { d: lens(14.5) } },
    handle: { d: handle(7.5), audited: { d: handle(14.5) } },
  },
  transitions: {
    'idle>audited': {
      cut: { span: 0.6, ease: 'inOut' }, lens: { span: 0.6, ease: 'inOut' }, handle: { span: 0.6, ease: 'inOut' },
      l1: { delay: 0.5, span: 0.5, ease: 'outBack', pop: 0.12 },
    },
    'audited>idle': { l1: { span: 0.35 }, cut: { delay: 0.25, span: 0.75, ease: 'inOut' }, lens: { delay: 0.25, span: 0.75, ease: 'inOut' }, handle: { delay: 0.25, span: 0.75, ease: 'inOut' } },
  },
}));
