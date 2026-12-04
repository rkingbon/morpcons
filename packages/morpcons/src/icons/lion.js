/** @mc-source  Lion: idle ↔ roaring — the jaw drops open and the mane spikes flare outward. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, ellipsePts, polar } from '../shapes.js';

// Mane: 8 rounded lobes around the face (outer radius R), valleys at r.
const mane = (R, r) => blob(Array.from({ length: 16 }, (_, i) => polar(12, 12, i % 2 ? r : R, -90 + i * 22.5)));
const mouth = (ry) => blob(ellipsePts(12, 15.2, 1.8, ry, 6, -90));

export default registerMorpCon(defineMorpCon({
  name: 'lion',
  title: 'Lion',
  category: 'creatures',
  tier: 'paid',
  tags: ['lion', 'safari', 'king', 'roar', 'wild'],
  states: ['idle', 'roaring'],
  duration: 520,
  parts: {
    mane: { d: mane(9.8, 8.2), origin: [12, 12], roaring: { d: mane(10.6, 8.4) } },
    face: { d: circle(12, 12, 5.6) },
    eyeL: { d: circle(10, 10.6, 0.8), fill: 1 },
    eyeR: { d: circle(14, 10.6, 0.8), fill: 1 },
    nose: { d: circle(12, 12.8, 0.8), fill: 1 },
    mouth: { d: mouth(0.15), roaring: { d: mouth(1.5) } },
  },
  transitions: {
    'idle>roaring': {
      mouth: { span: 0.6, ease: 'outBack' },
      mane: { delay: 0.1, span: 0.7, ease: 'outBack', pop: 0.06 },
    },
    'roaring>idle': {
      mouth: { span: 0.6 },
      mane: { span: 0.7 },
    },
  },
  loops: {
    roaring: (t) => ({ mane: { scale: 1 + Math.sin(t / 110) * 0.025 } }),
  },
}));
