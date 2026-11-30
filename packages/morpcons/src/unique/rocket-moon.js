/** @mc-source  Rocket → Moon — the rocket cuts its engine and its hull settles into the moon, with a flag planted on top. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob, circle, ellipsePts, line, poly, resample } from '../shapes.js';

// Turn points around (12, 12) by `deg` (clockwise), keeping each point's smoothness.
const turn = (pts, deg) => {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return pts.map(([x, y, k]) => {
    const p = [12 + (x - 12) * c - (y - 12) * s, 12 + (x - 12) * s + (y - 12) * c];
    return k == null ? p : [...p, k];
  });
};
const at = (pts) => turn(pts, 45);

// Rocket hull, nose up, tilted 45° to fly to the top right. 14 points.
const rocket = at(resample([
  [12, 3, 0.5], [14.3, 5.6], [15, 9], [15, 13], [14.5, 16.4, 0], [9.5, 16.4, 0], [9, 13], [9, 9], [9.7, 5.6],
], 14));
// Moon: a circle with the same 14 points, lined up with the rocket.
const moon = align(ellipsePts(11.5, 14, 7.5, 7.5, 14), rocket);

export default registerMorpCon(defineMorpCon({
  name: 'rocket-moon',
  title: 'Rocket to Moon',
  category: 'travel',
  tier: 'paid',
  tags: ['rocket', 'moon', 'space', 'launch', 'landing', 'mission', 'explore', 'goal', 'startup'],
  states: ['launch', 'landed'],
  duration: 720,
  parts: {
    body: { d: blob(rocket), landed: { d: blob(moon) } },
    window: { d: circle(...at([[12, 9.4]])[0], 1.6), landed: { d: circle(14.4, 12.2, 1.9) } },
    crater: { d: circle(8.8, 16.6, 1), origin: [8.8, 16.6], scale: 0, opacity: 0, landed: { scale: 1, opacity: 1 } },
    finL: { d: poly(...at([[9, 11.6], [6.4, 14.6], [6.6, 17.6], [9.3, 16.3]])), landed: { draw: 0, opacity: 0 } },
    finR: { d: poly(...at([[15, 11.6], [17.6, 14.6], [17.4, 17.6], [14.7, 16.3]])), landed: { draw: 0, opacity: 0 } },
    flame: {
      d: blob(at([[10.6, 18.6], [12, 21.6], [13.4, 18.6]]), { closed: false }),
      origin: at([[12, 17]])[0], landed: { scale: 0, opacity: 0 },
    },
    pole: { d: line(14.5, 6.9, 14.5, 2.4), draw: 0, landed: { draw: 1 } },
    banner: { d: poly([14.5, 2.4], [18.6, 3.7], [14.5, 5]), draw: 0, landed: { draw: 1 } },
  },
  transitions: {
    'launch>landed': {
      flame: { span: 0.25, ease: 'in' },
      finL: { span: 0.3 },
      finR: { span: 0.3 },
      body: { delay: 0.15, span: 0.65, ease: 'inOut' },
      window: { delay: 0.15, span: 0.65, ease: 'inOut' },
      crater: { delay: 0.5, span: 0.4, ease: 'outBack' },
      pole: { delay: 0.65, span: 0.25, ease: 'out', hop: 1 },
      banner: { delay: 0.8, span: 0.2, ease: 'out' },
    },
    'landed>launch': {
      banner: { span: 0.2 },
      pole: { span: 0.25 },
      crater: { span: 0.25 },
      body: { delay: 0.15, span: 0.65, ease: 'spring' },
      window: { delay: 0.15, span: 0.65, ease: 'spring' },
      finL: { delay: 0.55, span: 0.35 },
      finR: { delay: 0.55, span: 0.35 },
      flame: { delay: 0.7, span: 0.3, ease: 'outBack' },
    },
  },
  loops: {
    launch: (t) => ({ flame: { scale: 1 + Math.sin(t / 90) * 0.12 } }),
  },
}));
