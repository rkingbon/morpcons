/** @mc-source  Dolphin: swimming ↔ jumping — the body bends into an arc and leaps up out of the wave line, with a splash behind it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle } from '../shapes.js';

// Dolphin facing right, drawn straight; `bend` curls it over a circle of radius R (0 = straight).
const pts = [
  [21.8, 12.8, 0], [19.4, 13.6], [17, 15], [12.6, 15.8], [8.4, 14.8], [5.6, 12.8], [2.8, 14.8, 0], [3.8, 11.4, 0],
  [2.6, 8.4, 0], [6, 10.2], [10.2, 8.8], [9.6, 5.2, 0], [13.8, 8.3], [16.8, 8.9], [18.9, 10.7], [19.7, 12.2],
];
const bend = (list, R, rot, dx, dy) => list.map(([x, y, k]) => {
  const s = x - 12, n = y - 12;
  let px = x, py = y;
  if (R) { const t = s / R; px = 12 + (R - n) * Math.sin(t); py = 12 + R - (R - n) * Math.cos(t); }
  const a = (rot * Math.PI) / 180, c = Math.cos(a), si = Math.sin(a);
  const q = [12 + (px - 12) * c - (py - 12) * si + dx, 12 + (px - 12) * si + (py - 12) * c + dy];
  return k == null ? q : [...q, k];
});
const SWIM = [40, 0, 0, 0.4];
const JUMP = [24, -30, 0.4, -2];
const wave = (dy) => blob([[2, 20 + dy], [5.5, 18.6], [9, 20 + dy], [12.5, 18.6], [16, 20 + dy], [19.5, 18.6], [22, 19.6 + dy]], { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'dolphin',
  title: 'Dolphin',
  category: 'creatures',
  tier: 'paid',
  tags: ['dolphin', 'ocean', 'sea', 'marine', 'jump'],
  states: ['swimming', 'jumping'],
  duration: 620,
  parts: {
    body: { d: blob(bend(pts, ...SWIM)), jumping: { d: blob(bend(pts, ...JUMP)) } },
    eye: { d: circle(...bend([[17.2, 11.6]], ...SWIM)[0], 0.6), fill: 1, jumping: { d: circle(...bend([[17.2, 11.6]], ...JUMP)[0], 0.8) } },
    wave: { d: wave(0), jumping: { d: wave(0.4) } },
    dropA: { d: circle(5, 16.4, 0.7), fill: 1, origin: [5, 17], scale: 0, jumping: { scale: 1 } },
    dropB: { d: circle(7.6, 15.4, 0.6), fill: 1, origin: [7.6, 16], scale: 0, jumping: { scale: 1 } },
  },
  transitions: {
    'swimming>jumping': {
      body: { span: 0.8, ease: 'outBack' },
      eye: { span: 0.8, ease: 'outBack' },
      wave: { span: 0.5 },
      dropA: { delay: 0.35, span: 0.5, ease: 'outBack' },
      dropB: { delay: 0.45, span: 0.5, ease: 'outBack' },
    },
    'jumping>swimming': {
      dropA: { span: 0.3 },
      dropB: { span: 0.3 },
      body: { delay: 0.1, span: 0.9, ease: 'inOut' },
      eye: { delay: 0.1, span: 0.9, ease: 'inOut' },
      wave: { delay: 0.5, span: 0.5, wiggle: 0 },
    },
  },
  loops: {
    swimming: (t) => {
      const bob = { y: Math.sin(t / 420) * 0.5 };
      return { body: bob, eye: bob };
    },
  },
}));
