/** @mc-source  Duck: floating ↔ diving — the duck tips forward under the water line until only its tail points up. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, poly, rect } from '../shapes.js';

const O = [12, 14];
const TIP = 90;
// Rotate points around O (used to pre-rotate the dive pose so "d morph + rotate" lands on it).
const rot = (pts, deg) => {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return pts.map(([x, y, k]) => {
    const p = [O[0] + (x - O[0]) * c - (y - O[1]) * s, O[1] + (x - O[0]) * s + (y - O[1]) * c];
    return k == null ? p : [...p, k];
  });
};

const float = [
  [3, 9, 0], [6.4, 11.6], [12.6, 11.4], [13.2, 8.4], [13, 5.6], [15.2, 3.6], [17.6, 4.4],
  [18.2, 6.8], [16.8, 9], [17.2, 11.2], [19.4, 14.2], [17, 17.6], [9, 17.6], [4.4, 15.2], [3.2, 12],
];
// Dive pose as seen on screen: a round rump above the water with the tail tip pointing up, head underwater.
const dive = [
  [11.6, 4.6, 0], [12.8, 8], [13.6, 13], [14.4, 16], [16, 18.4], [15, 20.6], [12.6, 21.2],
  [11.6, 19.6], [12, 18], [11.4, 16.6], [8.6, 16], [7.2, 13.2], [7.4, 10.2], [8.2, 7.6], [9.8, 5.8],
];

// Everything below the water is hidden. The body's mask counter-rotates so it stays level.
const water = rect(-12, 13.4, 48, 24, 0);
const turned = (d, extra = {}) => ({ d, origin: O, mask: 'sea', ...extra, diving: { rotate: TIP } });
const wave = blob([[2, 15.6], [4.5, 15.1], [7, 15.6], [9.5, 16.1], [12, 15.6], [14.5, 15.1], [17, 15.6], [19.5, 16.1], [22, 15.6]], { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'duck',
  title: 'Duck',
  category: 'creatures',
  tier: 'paid',
  tags: ['duck', 'pond', 'bird', 'water', 'quack'],
  states: ['floating', 'diving'],
  duration: 650,
  parts: {
    sea: { role: 'mask', d: water, fill: 1, maskWidth: 0.01, origin: O, diving: { rotate: -TIP } },
    body: { d: blob(float), origin: O, mask: 'sea', diving: { d: blob(rot(dive, -TIP)), rotate: TIP } },
    beak: turned(poly([18, 6.2], [20.8, 7], [17.8, 8])),
    eye: turned(circle(15.8, 6.2, 0.9), { fill: 1 }),
    wave: { d: wave },
    splash: { d: 'M 5.2 12.6 L 3.6 11 M 15.6 12.6 L 17.2 11', draw: 0, diving: { draw: 1 } },
  },
  transitions: {
    'floating>diving': {
      body: { span: 0.8, ease: 'inOut' },
      beak: { span: 0.8, ease: 'inOut' },
      eye: { span: 0.8, ease: 'inOut' },
      sea: { span: 0.8, ease: 'inOut' },
      splash: { delay: 0.65, span: 0.35, ease: 'out' },
    },
    'diving>floating': {
      splash: { span: 0.25 },
      body: { delay: 0.15, span: 0.85, ease: 'outBack' },
      beak: { delay: 0.15, span: 0.85, ease: 'outBack' },
      eye: { delay: 0.15, span: 0.85, ease: 'outBack' },
      sea: { delay: 0.15, span: 0.85, ease: 'outBack' },
    },
  },
}));
