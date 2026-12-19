/** @mc-source  Social Graph: idle ↔ linked — three people draw links to each other, closing into a triangle as they lean in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const person = (key, cx, cy, dx, dy) => ({
  [`h${key}`]: { d: circle(cx, cy, 2.2), linked: { d: circle(cx + dx, cy + dy, 2.2) } },
  [`b${key}`]: {
    d: `M ${cx - 3.3} ${cy + 6} A 3.3 3.3 0 0 1 ${cx + 3.3} ${cy + 6}`,
    linked: { d: `M ${cx + dx - 3.3} ${cy + dy + 6} A 3.3 3.3 0 0 1 ${cx + dx + 3.3} ${cy + dy + 6}` },
  },
});
const link = (d, delay) => ({ d, draw: 0, linked: { draw: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'people-graph',
  title: 'Social Graph',
  category: 'people',
  tier: 'paid',
  tags: ['connections', 'network', 'contacts', 'relationships', 'linked', 'graph'],
  states: ['idle', 'linked'],
  duration: 760,
  parts: {
    ...person('T', 12, 3.8, 0, 0.4),
    ...person('L', 5, 14.2, 0.3, -0.3),
    ...person('R', 19, 14.2, -0.3, -0.3),
    lTL: link(line(9.3, 9.6, 6.6, 12.4)),
    lTR: link(line(14.7, 9.6, 17.4, 12.4)),
    lLR: link(line(9.3, 17.6, 14.7, 17.6)),
  },
  timing: {
    lTL: { delay: 0.25, span: 0.3, ease: 'out' },
    lLR: { delay: 0.45, span: 0.3, ease: 'out' },
    lTR: { delay: 0.65, span: 0.3, ease: 'out' },
  },
  transitions: {
    'linked>idle': { lTL: { delay: 0, span: 0.4 }, lLR: { delay: 0, span: 0.4 }, lTR: { delay: 0, span: 0.4 } },
  },
}));
