/** @mc-source  Picker Wheel: idle ↔ scrolled — rows inside a highlight band roll upward like a drum by one slot and settle. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

// Slot positions on the drum: y and half-width (rows shrink away from the band).
const SLOT = [[1.5, 2], [5.75, 4.5], [12, 6.5], [18.25, 4.5], [22.5, 2]];
// Each row has its own label length, so the centered value visibly changes.
const LEN = [0.55, 1, 0.6, 0.9];
const row = ([y, w], k) => line(12 - w * LEN[k], y, 12 + w * LEN[k], y);
const fade = (i) => (i === 0 || i === 4 ? 0 : 1);
const parts = { band: { d: rect(3, 8.75, 18, 6.5, 2) } };
[1, 2, 3, 4].forEach((s, k) => {
  parts[`r${k}`] = { d: row(SLOT[s], k), opacity: fade(s), scrolled: { d: row(SLOT[s - 1], k), opacity: fade(s - 1) } };
});

export default registerMorpCon(defineMorpCon({
  name: 'picker-wheel',
  title: 'Picker Wheel',
  category: 'layout',
  tier: 'paid',
  tags: ['picker', 'wheel', 'spinner', 'select', 'date picker', 'ios'],
  states: ['idle', 'scrolled'],
  duration: 720,
  parts,
  timing: Object.fromEntries([0, 1, 2, 3].map((k) => [`r${k}`, { span: 0.9, ease: 'outBack' }])),
}));
