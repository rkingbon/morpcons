/** @mc-source  Semicircle: half ↔ full — the flat base of the dome bows downward as the missing half swings up to complete the circle. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, blob } from '../shapes.js';

const R = 9;
// lower half as an open curve: k = 0 is a flat chord, k = 1 the full half circle
const lower = (cy, k) => blob(
  Array.from({ length: 9 }, (_, i) => {
    const a = Math.PI - (i * Math.PI) / 8;
    return [12 + R * Math.cos(a), cy + k * R * Math.sin(a)];
  }),
  { closed: false },
);

export default registerMorpCon(defineMorpCon({
  name: 'semicircle',
  title: 'Semicircle',
  category: 'geometry',
  tier: 'paid',
  tags: ['semicircle', 'half circle', 'dome', 'arc', 'shape'],
  states: ['half', 'full'],
  duration: 620,
  parts: {
    dome: { d: arc(12, 16, R, 180, 360), full: { d: arc(12, 12, R, 180, 360) } },
    base: { d: lower(16, 0), full: { d: lower(12, 1) } },
  },
  timing: {
    dome: { span: 0.8, ease: 'inOut' },
    base: { span: 1, ease: 'outBack' },
  },
}));
