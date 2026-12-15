/** @mc-source  Starred Email: idle ↔ starred — the star on the envelope's corner pops and fills in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly, polar, polygon, rect } from '../shapes.js';

const B = [18, 17.2];
const STAR = polygon(...Array.from({ length: 10 }, (_, i) => polar(B[0], B[1], i % 2 ? 2 : 4.4, -90 + i * 36)));

export default registerMorpCon(defineMorpCon({
  name: 'mail-star',
  title: 'Starred Email',
  category: 'inbox',
  tier: 'paid',
  tags: ['starred', 'star', 'favorite', 'important', 'email', 'flagged'],
  states: ['idle', 'starred'],
  duration: 520,
  parts: {
    m: { role: 'mask', d: STAR, fill: 1, maskWidth: 2.4 },
    body: { d: rect(2, 4, 16, 13, 2), mask: 'm' },
    flap: { d: poly([2, 7], [10, 12], [18, 7]), mask: 'm' },
    star: { d: STAR, origin: B, starred: { fill: 1, rotate: 72 } },
  },
  timing: { star: { ease: 'outBack', pop: 0.25 } },
}));
