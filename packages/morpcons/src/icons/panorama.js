/** @mc-source  Panorama: idle ↔ sweeping — the curved frame stretches wide while an arrow sweeps left to right beneath it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const frame = (L, R, c) => `M ${L} 4 Q 12 ${4 + c} ${R} 4 L ${R} 15.5 Q 12 ${15.5 - c} ${L} 15.5 Z`;
const MT = [[7, 12.5], [10, 9], [12.5, 11.5], [15, 8.5], [17, 10.5]];
const wide = (k) => poly(...MT.map(([x, y]) => [12 + (x - 12) * k, y]));

export default registerMorpCon(defineMorpCon({
  name: 'panorama',
  title: 'Panorama',
  category: 'camera',
  tier: 'paid',
  tags: ['panorama', 'wide', 'sweep', 'landscape'],
  states: ['idle', 'sweeping'],
  duration: 760,
  parts: {
    frame: { d: frame(5, 19, 1.5), sweeping: { d: frame(2, 22, 4) } },
    mtn: { d: wide(1), sweeping: { d: wide(1.35) } },
    shaft: { d: line(4, 20, 20, 20), draw: 0, sweeping: { draw: 1 } },
    head: { d: poly([18, 18.2], [20, 20], [18, 21.8]), opacity: 0, x: -4, sweeping: { opacity: 1, x: 0 } },
  },
  timing: {
    frame: { span: 0.75, ease: 'inOut' },
    mtn: { span: 0.75, ease: 'inOut' },
    shaft: { span: 0.75, ease: 'inOut' },
    head: { delay: 0.35, span: 0.55, ease: 'out' },
  },
  transitions: { 'sweeping>idle': { head: { delay: 0, span: 0.35, ease: 'inOut' } } },
}));
