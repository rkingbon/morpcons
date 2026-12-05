/** @mc-source  Landmark: idle ↔ visited — a star badge pops onto the arch's corner, cutting a clean gap round itself. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar, polygon } from '../shapes.js';

const S = [18.5, 5.5];
const star = polygon(...Array.from({ length: 10 }, (_, i) => polar(S[0], S[1], i % 2 ? 1.6 : 3.6, -90 + i * 36)));
const arch = 'M 4 21 L 4 9 L 20 9 L 20 21 L 15 21 L 15 14.5 A 3 3 0 0 0 9 14.5 L 9 21 Z';

export default registerMorpCon(defineMorpCon({
  name: 'landmark',
  title: 'Landmark',
  category: 'maps',
  tier: 'paid',
  tags: ['landmark', 'monument', 'sight', 'attraction', 'visited'],
  states: ['idle', 'visited'],
  duration: 520,
  parts: {
    cut: { role: 'mask', d: circle(S[0], S[1], 4.6), fill: 1, origin: S, scale: 0, visited: { scale: 1 } },
    arch: { d: arch, mask: 'cut' },
    attic: { d: line(3, 5, 21, 5), mask: 'cut' },
    star: { d: star, origin: S, fill: 1, scale: 0, opacity: 0, rotate: -72, visited: { scale: 1, opacity: 1, rotate: 0 } },
  },
  transitions: {
    'idle>visited': { cut: { span: 0.5, ease: 'out' }, star: { delay: 0.2, span: 0.8, ease: 'outBack', pop: 0.15 } },
    'visited>idle': { star: { span: 0.5 }, cut: { delay: 0.3, span: 0.7 } },
  },
}));
