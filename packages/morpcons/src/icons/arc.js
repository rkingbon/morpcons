/** @mc-source  Arc: short ↔ long — the curved stroke sweeps further round its hidden centre, its end dots riding along the circle. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc as arcPath, circle, polar } from '../shapes.js';

const C = [12, 12];
const OFF = 3.2; // short state sits nearer the middle
const R = 8.5;
const A0 = 95;
const A1 = 355;
const SHIFT = 60; // short state: 140° drawn, rotated so it stays centred on the upper left
const end = (deg, rot) => ({ d: circle(...polar(...C, R, deg), 1.3), fill: 1, origin: C, rotate: rot, x: OFF, y: OFF, long: { rotate: 0, x: 0, y: 0 } });

export default registerMorpCon(defineMorpCon({
  name: 'arc',
  title: 'Arc',
  category: 'geometry',
  tier: 'paid',
  tags: ['arc', 'curve', 'sector', 'bend', 'path'],
  states: ['short', 'long'],
  duration: 680,
  parts: {
    curve: { d: arcPath(...C, R, A0, A1), origin: C, draw: 140 / 260, rotate: SHIFT, x: OFF, y: OFF, long: { draw: 1, rotate: 0, x: 0, y: 0 } },
    p0: end(A0, SHIFT),
    p1: end(A1, -SHIFT),
  },
  timing: {
    curve: { span: 1, ease: 'inOut' },
    p0: { span: 1, ease: 'inOut' },
    p1: { span: 1, ease: 'inOut' },
  },
}));
