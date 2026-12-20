/** @mc-source  Compass → Map — the dial unfolds into a folded map, and the needle's two halves become its creases. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob, ellipsePts, poly, resample } from '../shapes.js';

// Tri-fold map: zig-zag top and bottom edges. 16 points, clockwise from the top left.
const map = resample([
  [2.5, 6, 0], [8.7, 3.5, 0], [15.3, 6, 0], [21.5, 3.5, 0],
  [21.5, 18, 0], [15.3, 20.5, 0], [8.7, 18, 0], [2.5, 20.5, 0],
], 16);
// Compass dial: a circle with the same 16 points, lined up with the map.
const dial = align(ellipsePts(12, 12, 9, 9, 16), map);

export default registerMorpCon(defineMorpCon({
  name: 'compass-map',
  title: 'Compass to Map',
  category: 'travel',
  tier: 'paid',
  tags: ['compass', 'map', 'navigation', 'direction', 'explore', 'route', 'guide', 'adventure', 'discover'],
  states: ['compass', 'map'],
  duration: 660,
  parts: {
    body: { d: blob(dial), map: { d: blob(map) } },
    north: {
      d: poly([9.4, 12], [12, 5.4], [14.6, 12]), fill: 1,
      map: { d: poly([8.7, 3.5], [8.7, 10.75], [8.7, 18]), fill: 0 },
    },
    south: { d: poly([9.4, 12], [12, 18.6], [14.6, 12]), map: { d: poly([15.3, 6], [15.3, 13.25], [15.3, 20.5]) } },
  },
  transitions: {
    'compass>map': {
      north: { span: 0.7, ease: 'inOut' },
      south: { delay: 0.05, span: 0.7, ease: 'inOut' },
      body: { delay: 0.1, span: 0.8, ease: 'inOut' },
    },
    'map>compass': {
      body: { span: 0.75, ease: 'inOut' },
      north: { delay: 0.25, span: 0.75, ease: 'outBack', wiggle: 18 },
      south: { delay: 0.25, span: 0.75, ease: 'outBack' },
    },
  },
  loops: {
    compass: (t) => {
      const r = Math.sin(t / 700) * 5;
      return { north: { rotate: r }, south: { rotate: r } };
    },
  },
}));
