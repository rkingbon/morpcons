/** @mc-source  Decimal Places: fewer ↔ more — the point stays put while a second zero slides in to its right and the arrow beneath flips to point right. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const zero = (cx, cy = 9, rx = 2.2, ry = 3.6) =>
  `M ${cx} ${cy - ry} A ${rx} ${ry} 0 1 1 ${cx} ${cy + ry} A ${rx} ${ry} 0 1 1 ${cx} ${cy - ry}`;
const arrow = (x0, x1, dir) => `M ${x0} 18.5 L ${x1} 18.5 M ${x1 - dir * 2.5} 16 L ${x1} 18.5 L ${x1 - dir * 2.5} 21`;

export default registerMorpCon(defineMorpCon({
  name: 'decimal',
  title: 'Decimal Places',
  category: 'math',
  tier: 'paid',
  tags: ['decimal', 'precision', 'places', 'round', 'spreadsheet'],
  states: ['fewer', 'more'],
  duration: 640,
  parts: {
    z0: { d: zero(4.5) },
    pt: { d: circle(8.8, 12.2, 0.4), fill: 1 },
    z1: { d: zero(13) },
    z2: { d: zero(13), opacity: 0, more: { d: zero(19.3), opacity: 1 } },
    arrow: { d: arrow(19, 6, -1), more: { d: arrow(5, 18, 1) } },
  },
  timing: {
    z2: { span: 0.7, ease: 'outBack' },
    arrow: { delay: 0.15, span: 0.85, ease: 'inOut' },
  },
}));
