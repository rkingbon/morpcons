/** @mc-source  Snowman → Melting → Puddle — the snowman slumps, his head sinks into his body, and all that's left is a puddle with a carrot and two coals. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob, circle, line, polar } from '../shapes.js';

// Snowman: a small head on a big round body, pinched at the neck and flat on the ground. 15 points clockwise from the crown.
const snowman = [
  [12, 2.8], [14.76, 4.09], [15.48, 7.33], [13.61, 9.62, 0], [16.24, 11.16], [18, 15.4], [16.6, 19.26],
  [15, 21, 0.5], [9, 21, 0.5], [7.4, 19.26], [6, 15.4], [7.76, 11.16], [10.39, 9.62, 0], [8.52, 7.33], [9.24, 4.09],
];
// Melting: the head sinks into a slumped, spreading body.
const melting = [
  [12, 7.4], [14.2, 8.2], [15, 10.4], [14.4, 12.4, 0.2], [17.4, 13.4], [19.2, 16.4], [19, 19.6],
  [16, 21, 0.5], [8, 21, 0.5], [5, 19.6], [4.8, 16.4], [6.6, 13.4], [9.6, 12.4, 0.2], [9, 10.4], [9.8, 8.2],
];
// Puddle: a wide, slightly wobbly pool on the ground.
const puddle = align(
  Array.from({ length: 15 }, (_, i) => {
    const a = (-90 + (i * 360) / 15) * (Math.PI / 180);
    const wob = 1 + 0.06 * Math.sin(i * 2.3);
    return [12 + 9.4 * Math.cos(a) * wob, 16.8 + 3.8 * Math.sin(a) * wob];
  }),
  snowman,
);

const coal = (x, y) => circle(x, y, 0.75);
const carrot = (x, y, deg, len = 2.8) => line(x, y, ...polar(x, y, len, deg));
// stick arm with a little twig
const arm = (x0, y0, x1, y1, tx, ty) => `${line(x0, y0, x1, y1)} ${line(...lerp([x0, y0], [x1, y1], 0.6), tx, ty)}`;
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

export default registerMorpCon(defineMorpCon({
  name: 'snowman-puddle',
  title: 'Snowman to Puddle',
  category: 'weather',
  tier: 'paid',
  tags: ['snowman', 'puddle', 'melt', 'winter', 'spring', 'thaw', 'snow', 'warm', 'temperature', 'christmas'],
  states: ['snowman', 'melting', 'puddle'],
  duration: 760,
  parts: {
    body: { d: blob(snowman), melting: { d: blob(melting) }, puddle: { d: blob(puddle) } },
    // coal buttons on his belly end up floating in the puddle
    coal0: { d: coal(12, 13.4), fill: 1, melting: { d: coal(11.2, 15.8) }, puddle: { d: coal(7.6, 17.2) } },
    coal1: { d: coal(12, 17.4), fill: 1, melting: { d: coal(12.8, 18.8) }, puddle: { d: coal(10.4, 18.2) } },
    nose: { d: carrot(13.2, 6.8, 10, 4.2), melting: { d: carrot(13, 10.4, 30, 3.6) }, puddle: { d: carrot(13.6, 18, -16, 3.2) } },
    armL: {
      d: arm(5, 13.2, 2.6, 10.4, 2.6, 12.8),
      melting: { d: arm(5, 15.2, 2.6, 18.2, 2.4, 15.4) },
      puddle: { d: arm(6, 17.6, 6, 17.6, 6, 17.6), draw: 0, opacity: 0 },
    },
    armR: {
      d: arm(19, 13.2, 21.4, 10.4, 21.4, 12.8),
      melting: { d: arm(19, 15.2, 21.4, 18.2, 21.6, 15.4) },
      puddle: { d: arm(18, 17.6, 18, 17.6, 18, 17.6), draw: 0, opacity: 0 },
    },
  },
  transitions: {
    'snowman>melting': {
      body: { span: 0.85, ease: 'inOut' },
      coal0: { delay: 0.05, span: 0.8, ease: 'inOut' },
      coal1: { delay: 0.08, span: 0.8, ease: 'inOut' },
      nose: { delay: 0.1, span: 0.8, ease: 'inOut' },
      armL: { delay: 0.15, span: 0.75, ease: 'inOut' },
      armR: { delay: 0.15, span: 0.75, ease: 'inOut' },
    },
    'melting>puddle': {
      armL: { span: 0.4, ease: 'in' },
      armR: { span: 0.4, ease: 'in' },
      body: { delay: 0.1, span: 0.8, ease: 'inOut' },
      coal0: { delay: 0.2, span: 0.75, ease: 'inOut' },
      coal1: { delay: 0.25, span: 0.75, ease: 'inOut' },
      nose: { delay: 0.2, span: 0.8, ease: 'outBack' },
    },
    'puddle>snowman': {
      body: { span: 0.75, ease: 'spring', hop: 1.5 },
      coal0: { delay: 0.1, span: 0.7, ease: 'out' },
      coal1: { delay: 0.1, span: 0.7, ease: 'out' },
      nose: { delay: 0.15, span: 0.7, ease: 'out' },
      armL: { delay: 0.55, span: 0.45, ease: 'outBack' },
      armR: { delay: 0.6, span: 0.4, ease: 'outBack' },
    },
    'snowman>puddle': {
      armL: { span: 0.35, ease: 'in' },
      armR: { span: 0.35, ease: 'in' },
      body: { delay: 0.1, span: 0.85, ease: 'inOut' },
      coal0: { delay: 0.15, span: 0.8, ease: 'inOut' },
      coal1: { delay: 0.2, span: 0.8, ease: 'inOut' },
      nose: { delay: 0.15, span: 0.85, ease: 'inOut' },
    },
    'puddle>melting': {
      body: { span: 0.75, ease: 'out' },
      coal0: { delay: 0.1, span: 0.7, ease: 'out' },
      coal1: { delay: 0.1, span: 0.7, ease: 'out' },
      nose: { delay: 0.1, span: 0.7, ease: 'out' },
      armL: { delay: 0.5, span: 0.5, ease: 'out' },
      armR: { delay: 0.55, span: 0.45, ease: 'out' },
    },
    'melting>snowman': {
      body: { span: 0.75, ease: 'spring', hop: 1 },
      coal0: { span: 0.7, ease: 'out' },
      coal1: { span: 0.7, ease: 'out' },
      nose: { span: 0.7, ease: 'out' },
      armL: { delay: 0.2, span: 0.7, ease: 'outBack' },
      armR: { delay: 0.2, span: 0.7, ease: 'outBack' },
    },
  },
}));
