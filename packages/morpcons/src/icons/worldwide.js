/** @mc-source  Worldwide: local ↔ global — the pin expands into a globe with meridian lines. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, ellipsePts, line, polar } from '../shapes.js';

// Twelve outline points from the top, clockwise: pin head arc, tip, head arc again.
const H = [12, 9.2], R = 6.2;
const pinPts = [
  ...[-90, -60, -30, 0, 30].map((a) => polar(H[0], H[1], R, a)),
  [15.6, 15.2], [12, 20.8, 0], [8.4, 15.2],
  ...[150, 180, 210, 240].map((a) => polar(H[0], H[1], R, a)),
];
const globePts = ellipsePts(12, 12, 9, 9, 12);
// meridian ellipse drawn bottom → top → bottom (both arcs clockwise)
const meridian = (rx, ry) => `M 12 ${12 + ry} A ${rx} ${ry} 0 0 1 12 ${12 - ry} A ${rx} ${ry} 0 0 1 12 ${12 + ry}`;

export default registerMorpCon(defineMorpCon({
  name: 'worldwide',
  title: 'Worldwide',
  category: 'maps',
  tier: 'paid',
  tags: ['worldwide', 'global', 'international', 'everywhere', 'world'],
  states: ['local', 'global'],
  duration: 620,
  parts: {
    outline: { d: blob(pinPts), global: { d: blob(globePts) } },
    dot: { d: circle(H[0], H[1], 2.2), origin: H, global: { opacity: 0, scale: 0 } },
    meridian: { d: meridian(0, 2.2), opacity: 0, global: { d: meridian(4, 9), opacity: 1 } },
    equator: { d: line(12, 12, 12, 12), opacity: 0, global: { d: line(3, 12, 21, 12), opacity: 1 } },
  },
  transitions: {
    'local>global': {
      outline: { span: 0.7, ease: 'outBack' },
      dot: { span: 0.35 },
      meridian: { delay: 0.35, span: 0.65, ease: 'outBack' },
      equator: { delay: 0.45, span: 0.55, ease: 'out' },
    },
    'global>local': {
      equator: { span: 0.4 }, meridian: { span: 0.5 },
      outline: { delay: 0.2, span: 0.8, ease: 'outBack' },
      dot: { delay: 0.6, span: 0.4, ease: 'outBack' },
    },
  },
}));
