/** @mc-source  Flashlight off ↔ on — the torch kicks back as the switch clicks and three beams shoot out of its head. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

// Drawn upright around x = 12 (head on top), then rotated 45° so it points to
// the top-right corner; every point is placed per state (no stroke scaling).
const torch =
  'M 7.5 4 L 16.5 4 L 16.5 6 C 16.5 8 15 8.5 15 10.5 L 15 20.5 C 15 21.33 14.33 22 13.5 22 ' +
  'L 10.5 22 C 9.67 22 9 21.33 9 20.5 L 9 10.5 C 9 8.5 7.5 8 7.5 6 L 7.5 4 Z';
const band = line(7.5, 7, 16.5, 7);
const sw = line(12, 13.5, 12, 15.5);

const r3 = (n) => Math.round(n * 1000) / 1000;
function place(d, [cx, cy, k = 1], deg = 45) {
  const a = (deg * Math.PI) / 180;
  const c = Math.cos(a);
  const s = Math.sin(a);
  let i = 0;
  let px = 0;
  return d.replace(/-?\d+(\.\d+)?/g, (m) => {
    const n = Number(m);
    if (i++ % 2 === 0) { px = n; return '\u0000'; }
    const dx = (px - 12) * k;
    const dy = (n - 12) * k;
    return `${r3(cx + dx * c - dy * s)} ${r3(cy + dx * s + dy * c)}`;
  }).replace(/\u0000 /g, '');
}

const OFF = [11.4, 12.6];
const ON = [9.8, 14.2, 0.8]; // kicks back and shrinks a touch to make room for the beams
const body = (d) => ({ d: place(d, OFF), on: { d: place(d, ON) } });
// beams fan out in front of the head (in the "on" pose)
const beam = (x1, y1, x2, y2) => ({ d: place(line(x1, y1, x2, y2), ON), draw: 0, on: { draw: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'flashlight',
  title: 'Flashlight',
  category: 'workshop',
  tier: 'paid',
  tags: ['flashlight', 'torch', 'light', 'lamp', 'beam', 'on', 'off'],
  states: ['off', 'on'],
  duration: 480,
  parts: {
    torch: body(torch),
    band: body(band),
    switch: { ...body(sw), on: { d: place(line(12, 12.5, 12, 14.5), ON) } },
    rayL: beam(7.5, 1.5, 6, -1.5),
    rayC: beam(12, 1, 12, -4),
    rayR: beam(16.5, 1.5, 18, -1.5),
  },
  transitions: {
    'off>on': {
      torch: { span: 0.4, ease: 'out' },
      band: { span: 0.4, ease: 'out' },
      switch: { span: 0.4, ease: 'out' },
      rayC: { delay: 0.3, span: 0.5, ease: 'out' },
      rayL: { delay: 0.4, span: 0.5, ease: 'out' },
      rayR: { delay: 0.4, span: 0.5, ease: 'out' },
    },
    'on>off': {
      rayL: { span: 0.4 },
      rayC: { span: 0.4 },
      rayR: { span: 0.4 },
      torch: { delay: 0.3, span: 0.7, ease: 'outBack' },
      band: { delay: 0.3, span: 0.7, ease: 'outBack' },
      switch: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
  },
}));
