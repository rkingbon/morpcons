/** @mc-source  Border: open ↔ closed — the dashed border across the map tile closes up solid and a barrier bar drops across it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

// a wavy border down the tile, cut into four dashes; 'closed' grows them until they meet
const X = (y) => 12 + 2.2 * Math.sin(((y - 3) / 18) * Math.PI * 2);
const seg = (y0, y1) => `M ${X(y0).toFixed(3)} ${y0} L ${X((y0 + y1) / 2).toFixed(3)} ${(y0 + y1) / 2} L ${X(y1).toFixed(3)} ${y1}`;
const dashes = (len) => [0, 1, 2, 3].map((i) => {
  const y0 = 3 + 4.5 * i + (4.5 - len) / 2;
  return seg(y0, y0 + len);
}).join(' ');
const bar = rect(6.5, 10.75, 11, 2.5, 1.25);

export default registerMorpCon(defineMorpCon({
  name: 'border',
  title: 'Border',
  category: 'maps',
  tier: 'paid',
  tags: ['border', 'boundary', 'country', 'region', 'crossing'],
  states: ['open', 'closed'],
  duration: 560,
  parts: {
    cut: { role: 'mask', d: bar, maskWidth: 2.5, fill: 1, y: -7, opacity: 0, closed: { y: 0, opacity: 1 } },
    tile: { d: rect(3, 3, 18, 18, 2.5) },
    line: { d: dashes(1.6), mask: 'cut', closed: { d: dashes(4.5) } },
    bar: { d: bar, fill: 1, y: -7, opacity: 0, closed: { y: 0, opacity: 1 } },
  },
  transitions: {
    'open>closed': { line: { span: 0.5 }, bar: { delay: 0.35, span: 0.65, ease: 'outBack' }, cut: { delay: 0.35, span: 0.65, ease: 'outBack' } },
    'closed>open': { bar: { span: 0.5, ease: 'in' }, cut: { span: 0.5, ease: 'in' }, line: { delay: 0.4, span: 0.6 } },
  },
}));
