/** @mc-source  Slow Motion: normal ↔ slow — the solid ring shortens and its trailing dots spread apart, then the ring turns slowly. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, polar, polygon } from '../shapes.js';

const R = 9;
const dots = (a0, a1) => Array.from({ length: 4 }, (_, i) => circle(...polar(12, 12, R, a0 + ((i + 1) * (a1 - a0)) / 5), 0.2)).join(' ');
const O = [12, 12];

export default registerMorpCon(defineMorpCon({
  name: 'slow-motion',
  title: 'Slow Motion',
  category: 'camera',
  tier: 'paid',
  tags: ['slow', 'motion', 'slomo', 'video'],
  states: ['normal', 'slow'],
  duration: 700,
  parts: {
    ring: { d: arc(12, 12, R, -90, 150), origin: O, slow: { d: arc(12, 12, R, -90, 30) } },
    dots: { d: dots(150, 270), origin: O, slow: { d: dots(30, 270) } },
    play: { d: polygon([10, 8.5], [15.5, 12], [10, 15.5]) },
  },
  timing: { ring: { span: 0.9, ease: 'inOut' }, dots: { span: 0.9, ease: 'inOut' } },
  loops: {
    slow: (t) => { const r = (t / 1000) * 24; return { ring: { rotate: r }, dots: { rotate: r } }; },
  },
}));
