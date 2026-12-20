/** @mc-source  Suitcase → Plane — the handle folds away and the case's outline stretches into an airliner taking off. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob, line, poly, resample } from '../shapes.js';

// Turn points around (12, 12) by `deg` (clockwise), keeping each point's smoothness.
const turn = (pts, deg) => {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return pts.map(([x, y, k]) => {
    const p = [12 + (x - 12) * c - (y - 12) * s, 12 + (x - 12) * s + (y - 12) * c];
    return k == null ? p : [...p, k];
  });
};

// Airliner seen from above, nose up, then tilted 45° so it climbs to the top right. 18 points.
const plane = turn([
  [12, 2.8, 0.7], [13.3, 5], [13.3, 9.4, 0], [20.6, 13.6, 0.2], [20.6, 15.4, 0.2], [13.3, 13.6, 0],
  [13.1, 17.6, 0], [15.8, 19.6, 0.2], [15.8, 21, 0.2], [12, 20.2, 0], [8.2, 21, 0.2], [8.2, 19.6, 0.2],
  [10.9, 17.6, 0], [10.7, 13.6, 0], [3.4, 15.4, 0.2], [3.4, 13.6, 0.2], [10.7, 9.4, 0], [10.7, 5],
], 45);
// Suitcase body: a rounded box with the same 18 points, lined up with the plane.
const suitcase = align(resample([[3.5, 8, 0.35], [20.5, 8, 0.35], [20.5, 20.5, 0.35], [3.5, 20.5, 0.35]], 18), plane);

export default registerMorpCon(defineMorpCon({
  name: 'suitcase-plane',
  title: 'Suitcase to Plane',
  category: 'travel',
  tier: 'paid',
  tags: ['suitcase', 'luggage', 'plane', 'airplane', 'flight', 'travel', 'trip', 'departure', 'vacation'],
  states: ['packed', 'flying'],
  duration: 680,
  parts: {
    body: { d: blob(suitcase), flying: { d: blob(plane) } },
    handle: { d: poly([9, 8], [9, 4.8], [15, 4.8], [15, 8]), flying: { draw: 0, opacity: 0 } },
    strapL: { d: line(8.5, 11, 8.5, 17.5), flying: { draw: 0, opacity: 0 } },
    strapR: { d: line(15.5, 11, 15.5, 17.5), flying: { draw: 0, opacity: 0 } },
  },
  transitions: {
    'packed>flying': {
      handle: { span: 0.3 },
      strapL: { span: 0.25 },
      strapR: { delay: 0.05, span: 0.25 },
      body: { delay: 0.15, span: 0.85, ease: 'inOut', hop: 2 },
    },
    'flying>packed': {
      body: { span: 0.7, ease: 'inOut' },
      handle: { delay: 0.6, span: 0.4, ease: 'out' },
      strapL: { delay: 0.65, span: 0.35 },
      strapR: { delay: 0.7, span: 0.3 },
    },
  },
  loops: {
    flying: (t) => ({ body: { y: Math.sin(t / 420) * 0.4, x: Math.sin(t / 420) * -0.2 } }),
  },
}));
