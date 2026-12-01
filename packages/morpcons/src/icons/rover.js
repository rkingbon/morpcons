/** @mc-source  Rover: parked ↔ driving — the wheels roll, the body rides the bumps and the camera mast swivels. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, line, rect } from '../shapes.js';

const WHEELS = [6, 12, 18];
const WY = 18.6;
const wheel = (x) => ({ d: arc(x, WY, 2.4, 20, 335), origin: [x, WY], driving: { rotate: 180 } });

export default registerMorpCon(defineMorpCon({
  name: 'rover',
  title: 'Rover',
  category: 'lab',
  tier: 'paid',
  tags: ['rover', 'mars', 'explore', 'space', 'vehicle'],
  states: ['parked', 'driving'],
  duration: 600,
  parts: {
    head: { d: rect(14.5, 3, 5, 2.5, 1), origin: [16.5, 5.5] },
    mast: { d: line(16.5, 5.5, 16.5, 8.5) },
    body: { d: rect(4, 8.5, 16, 5, 1.5) },
    ...Object.fromEntries(WHEELS.map((x, i) => [`w${i}`, wheel(x)])),
  },
  loops: {
    driving: (t) => {
      const bob = 0.35 * Math.sin(t / 110);
      const out = {
        head: { y: bob, rotate: 10 * Math.sin(t / 600) },
        mast: { y: bob },
        body: { y: bob },
      };
      WHEELS.forEach((_, i) => { out[`w${i}`] = { rotate: t * 0.4 }; });
      return out;
    },
  },
  timing: Object.fromEntries(WHEELS.map((_, i) => [`w${i}`, { ease: 'in' }])),
  transitions: {
    'parked>driving': { head: { wiggle: 14 } },
    'driving>parked': Object.fromEntries(WHEELS.map((_, i) => [`w${i}`, { ease: 'out' }])),
  },
}));
