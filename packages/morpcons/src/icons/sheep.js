/** @mc-source  Sheep: woolly ↔ sheared — the scalloped fleece shrinks into a slim smooth body and wool tufts drift away. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, ellipsePts, line } from '../shapes.js';

const N = 18;
// Wool: bumps (round) alternate with softened valleys; sheared: the same points on a slim ellipse.
const wool = ellipsePts(10.6, 12.6, 6.8, 4.8, N, -100).map(([x, y], i) => {
  const k = i % 2 ? 1.12 : 0.92;
  return [10.6 + (x - 10.6) * k, 12.6 + (y - 12.6) * k, i % 2 ? 1 : 0.8];
});
const bare = ellipsePts(11.4, 13.4, 5.6, 3.4, N, -100).map(([x, y], i) => [x, y, i % 2 ? 1 : 0.8]);
const oval = (cx, cy, rx, ry, deg) => {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return ellipsePts(0, 0, rx, ry, 8).map(([x, y]) => [cx + x * c - y * s, cy + x * s + y * c]);
};
const head = blob(oval(18.4, 11, 2.2, 3.1, -40));
const tufts = [[6.4, 6], [11, 4.6], [15, 5.8]];

export default registerMorpCon(defineMorpCon({
  name: 'sheep',
  title: 'Sheep',
  category: 'creatures',
  tier: 'paid',
  tags: ['sheep', 'lamb', 'wool', 'farm', 'animal'],
  states: ['woolly', 'sheared'],
  duration: 620,
  parts: {
    hole: { role: 'mask', d: head, fill: 1, maskWidth: 2.2, sheared: { x: -0.6 } },
    body: { d: blob(wool), mask: 'hole', sheared: { d: blob(bare) } },
    head: { d: head, sheared: { x: -0.6 } },
    eye: { d: circle(18.4, 10.2, 0.8), fill: 1, sheared: { x: -0.6 } },
    legs: {
      d: `${line(8, 17.6, 8, 20.6)} ${line(13.6, 17.6, 13.6, 20.6)}`,
      sheared: { d: `${line(8.4, 16.4, 8.4, 20.6)} ${line(14, 16.4, 14, 20.6)}` },
    },
    ...Object.fromEntries(tufts.map(([x, y], i) => [`tuft${i}`, { d: circle(x, y, 1.1), opacity: 0, sheared: { y: -3, x: (i - 1) * 1.2 } }])),
  },
  transitions: {
    'woolly>sheared': {
      body: { span: 0.75, ease: 'inOut' },
      legs: { span: 0.75, ease: 'inOut' },
      head: { delay: 0.2, span: 0.6 },
      hole: { delay: 0.2, span: 0.6 },
      eye: { delay: 0.2, span: 0.6 },
      ...Object.fromEntries(tufts.map((_, i) => [`tuft${i}`, { delay: 0.1 + i * 0.08, span: 0.7, flash: 1, ease: 'out' }])),
    },
    'sheared>woolly': {
      body: { span: 0.8, ease: 'outBack' },
      legs: { span: 0.8, ease: 'outBack' },
      head: { span: 0.6 },
      hole: { span: 0.6 },
      eye: { span: 0.6 },
    },
  },
}));
