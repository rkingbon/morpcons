/** @mc-source  Sphere: still ↔ spinning — the longitude curves slide across the ball and the axis tilts, so the sphere appears to spin. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const R = 9;
const K = 0.5523;
const n = (v) => Math.round(v * 1000) / 1000;
// meridian at longitude `lon` (front view): half ellipse from the north to the south pole
const meridian = (lon) => {
  const rx = R * Math.sin((lon * Math.PI) / 180);
  return `M 12 3 C ${n(12 + K * rx)} 3 ${n(12 + rx)} ${n(12 - K * R)} ${n(12 + rx)} 12 C ${n(12 + rx)} ${n(12 + K * R)} ${n(12 + K * rx)} 21 12 21`;
};
// front half of a latitude ring at height y with half-width w
const latitude = (y, w, ry) =>
  `M ${n(12 - w)} ${y} C ${n(12 - w)} ${n(y + K * ry)} ${n(12 - K * w)} ${n(y + ry)} 12 ${n(y + ry)} C ${n(12 + K * w)} ${n(y + ry)} ${n(12 + w)} ${n(y + K * ry)} ${n(12 + w)} ${y}`;

const TILT = -22;
const tilt = { origin: [12, 12], spinning: { rotate: TILT } };
const parts = {
  ball: { d: circle(12, 12, R) },
  equator: { d: latitude(12, R, 3), ...tilt },
};
const timing = { equator: { span: 0.8, ease: 'inOut' } };
[-48, 48].forEach((lon, i) => {
  parts[`m${i}`] = {
    d: meridian(lon),
    origin: [12, 12],
    spinning: { d: meridian(lon + 38), rotate: TILT },
  };
  timing[`m${i}`] = { delay: i * 0.05, span: 0.85, ease: 'inOut' };
});

export default registerMorpCon(defineMorpCon({
  name: 'sphere',
  title: 'Sphere',
  category: 'geometry',
  tier: 'free',
  tags: ['sphere', 'ball', '3d', 'orb', 'globe'],
  states: ['still', 'spinning'],
  duration: 700,
  parts,
  timing,
}));
