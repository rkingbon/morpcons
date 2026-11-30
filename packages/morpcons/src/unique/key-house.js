/** @mc-source  Key → Home — the key's bow swells into a house, its shaft swings down into the front door. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob, circle, ellipsePts, line, poly, resample } from '../shapes.js';

// House: pitched roof with eaves over a box. 10 points, clockwise from the roof peak.
const house = resample([
  [12, 3, 0], [21, 11, 0], [18.5, 11, 0], [18.5, 20.5, 0], [5.5, 20.5, 0], [5.5, 11, 0], [3, 11, 0],
], 10);
// Key bow: a ring with the same 10 points, lined up with the house.
const bow = align(ellipsePts(6.5, 12, 4, 4, 10), house);

export default registerMorpCon(defineMorpCon({
  name: 'key-house',
  title: 'Key to Home',
  category: 'travel',
  tier: 'paid',
  tags: ['key', 'house', 'home', 'rental', 'real estate', 'check-in', 'stay', 'move in', 'access'],
  states: ['key', 'home'],
  duration: 680,
  parts: {
    body: { d: blob(bow), home: { d: blob(house) } },
    hole: { d: circle(6.5, 12, 1.2), home: { d: circle(12, 8.4, 1.3) } },
    shaft: {
      d: poly([10.5, 12], [20.5, 12], [20.5, 15.2], [18.2, 15.2]),
      home: { d: poly([10, 20.5], [10, 15], [14, 15], [14, 20.5]) },
    },
    tooth: { d: line(16, 12, 16, 14.6), home: { draw: 0, opacity: 0 } },
  },
  transitions: {
    'key>home': {
      tooth: { span: 0.25 },
      body: { delay: 0.1, span: 0.7, ease: 'inOut', hop: 1.5 },
      hole: { delay: 0.15, span: 0.65, ease: 'inOut' },
      shaft: { delay: 0.2, span: 0.7, ease: 'inOut' },
    },
    'home>key': {
      shaft: { span: 0.65, ease: 'inOut' },
      body: { delay: 0.1, span: 0.7, ease: 'inOut' },
      hole: { delay: 0.1, span: 0.7, ease: 'inOut' },
      tooth: { delay: 0.7, span: 0.3, ease: 'out' },
    },
  },
}));
