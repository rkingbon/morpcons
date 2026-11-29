/** @mc-source  Atom: three electrons race round tilted elliptical orbits about a nucleus. */
import { defineLoader, registerLoader } from '../loader.js';
import { circle } from '../shapes.js';

const RX = 9;
const RY = 3.3;
const TILTS = [0, 60, 120];
const PHASES = [0, 0.37, 0.71]; // spread so the electrons never bunch up
const f = (n) => String(Math.round(n * 1000) / 1000);
const ellipse = `M ${f(12 - RX)} 12 A ${RX} ${RY} 0 0 1 ${f(12 + RX)} 12 A ${RX} ${RY} 0 0 1 ${f(12 - RX)} 12`;

/** Point on the orbit tilted by `tilt` degrees at parameter angle t (radians). */
function onOrbit(tilt, t) {
  const x = RX * Math.cos(t);
  const y = RY * Math.sin(t);
  const k = (tilt * Math.PI) / 180;
  return [12 + x * Math.cos(k) - y * Math.sin(k), 12 + x * Math.sin(k) + y * Math.cos(k)];
}

const parts = { nucleus: { d: circle(12, 12, 1.2), fill: 1 } };
TILTS.forEach((tilt, i) => {
  parts[`o${i}`] = { d: ellipse, rotate: tilt, opacity: 0.25 };
  parts[`e${i}`] = { d: circle(...onOrbit(tilt, 2 * Math.PI * PHASES[i]), 0.9), fill: 1 };
});

export default registerLoader(defineLoader({
  name: 'atom',
  title: 'Atom',
  category: 'orbit',
  tier: 'paid',
  tags: ['atom', 'science', 'electron', 'orbit', 'physics', 'nucleus'],
  duration: 2400,
  still: 0.1,
  parts,
  frame(p) {
    const out = {};
    TILTS.forEach((tilt, i) => {
      const t = 2 * Math.PI * (p + PHASES[i]);
      // sin(t) > 0 is the near half of the orbit: the electron grows and brightens there.
      const depth = Math.sin(t);
      out[`e${i}`] = { d: circle(...onOrbit(tilt, t), 0.95 + 0.25 * depth), opacity: 0.68 + 0.32 * depth };
    });
    return out;
  },
}));
