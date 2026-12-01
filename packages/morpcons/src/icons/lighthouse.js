/** @mc-source  Lighthouse: off ↔ on — the lamp room fills and twin light beams sweep out from the top. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon, rect } from '../shapes.js';

const LAMP = [12, 7.75];
const beam = (x1, y1, x2, y2) => ({ d: line(x1, y1, x2, y2), origin: LAMP, draw: 0, opacity: 0, on: { draw: 1, opacity: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'lighthouse',
  title: 'Lighthouse',
  category: 'architecture',
  tier: 'free',
  tags: ['lighthouse', 'beacon', 'coast', 'harbor', 'navigation'],
  states: ['off', 'on'],
  duration: 600,
  parts: {
    roof: { d: polygon([9, 5.5], [12, 2.5], [15, 5.5]) },
    lamp: { d: rect(10, 5.5, 4, 4.5, 0.5), on: { fill: 1 } },
    gallery: { d: line(8.5, 10, 15.5, 10) },
    tower: { d: 'M 8.5 21 L 10 10 M 14 10 L 15.5 21' },
    band: { d: line(9.4, 15.5, 14.6, 15.5) },
    ground: { d: line(5, 21, 19, 21) },
    bl1: beam(7.5, 6.8, 3, 5),
    bl2: beam(7.5, 8.7, 3, 10.5),
    br1: beam(16.5, 6.8, 21, 5),
    br2: beam(16.5, 8.7, 21, 10.5),
  },
  loops: {
    on: (t) => {
      const s = Math.sin(t / 500);
      return { bl1: { rotate: 4 * s }, bl2: { rotate: 4 * s }, br1: { rotate: -4 * s }, br2: { rotate: -4 * s } };
    },
  },
  transitions: {
    'off>on': {
      lamp: { span: 0.45, pop: 0.15 },
      bl1: { delay: 0.3, span: 0.55, ease: 'out' },
      br1: { delay: 0.3, span: 0.55, ease: 'out' },
      bl2: { delay: 0.42, span: 0.55, ease: 'out' },
      br2: { delay: 0.42, span: 0.55, ease: 'out' },
    },
    'on>off': {
      bl1: { span: 0.45 },
      br1: { span: 0.45 },
      bl2: { span: 0.45 },
      br2: { span: 0.45 },
      lamp: { delay: 0.35, span: 0.65 },
    },
  },
}));
