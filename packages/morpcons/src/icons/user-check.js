/** @mc-source  Approve User: idle ↔ approved — a check draws in at the corner as the person's shoulders lift. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

const CHECK = poly([14.5, 17], [17, 19.5], [21.5, 14.5]);
const body = (y) => `M 2 21 L 2 ${y + 4} A 4 4 0 0 1 6 ${y} L 12 ${y} A 4 4 0 0 1 16 ${y + 4} L 16 21`;

export default registerMorpCon(defineMorpCon({
  name: 'user-check',
  title: 'Approve User',
  category: 'people',
  tier: 'free',
  tags: ['approve user', 'user check', 'accepted', 'confirmed', 'member', 'verified member'],
  states: ['idle', 'approved'],
  duration: 600,
  parts: {
    m: { role: 'mask', d: CHECK, fill: 0, maskWidth: 2.6, draw: 0, approved: { draw: 1 } },
    head: { d: circle(9, 7, 4), mask: 'm', approved: { d: circle(9, 6, 4) } },
    body: { d: body(15), mask: 'm', approved: { d: body(13.8) } },
    check: { d: CHECK, draw: 0, approved: { draw: 1 } },
  },
  transitions: {
    'idle>approved': {
      head: { span: 0.6, ease: 'outBack' },
      body: { span: 0.6, ease: 'outBack' },
      m: { delay: 0.3, span: 0.7, ease: 'out' },
      check: { delay: 0.3, span: 0.7, ease: 'out', pop: 0.2 },
    },
    'approved>idle': { check: { span: 0.5 }, m: { span: 0.5 }, head: { delay: 0.3, span: 0.7 }, body: { delay: 0.3, span: 0.7 } },
  },
}));
