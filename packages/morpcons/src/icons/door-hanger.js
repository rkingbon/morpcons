/** @mc-source  Door Hanger: clean-room ↔ do-not-disturb — the hanger flips over on the door handle, turning its sparkle side away to show a moon. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, ellipsePts, polar, poly, rect, sparkle } from '../shapes.js';

// Squash a path (absolute M/L/C/Z only) horizontally around x = 12 — the edge-on half of a flip.
const sx = (d, s) => {
  let i = 0;
  return d.replace(/-?\d*\.?\d+/g, (m) => (i++ % 2 === 0 ? String(Math.round((12 + (m - 12) * s) * 1000) / 1000) : m));
};
const EDGE = 0.04;

const body = rect(6.5, 2.5, 11, 19, 2.5);
const hole = blob(ellipsePts(12, 6.5, 1.6, 1.6, 8));
const moonOut = [-50, -115, -180, -245, -310].map((a) => [...polar(12, 15, 3.2, a), 1]);
moonOut[0][2] = 0;
moonOut[4][2] = 0;
const moon = blob([...moonOut, [12.6, 15, 1]]);
const zz = poly([14, 10.3], [15.4, 10.3], [14, 11.7], [15.4, 11.7]);

// Front face shows on clean-room and squashes edge-on; the back face unsquashes on do-not-disturb.
const frontPart = (d) => ({ d, 'do-not-disturb': { d: sx(d, EDGE), opacity: 0 } });
const backPart = (d) => ({ d: sx(d, EDGE), opacity: 0, 'do-not-disturb': { d, opacity: 1 } });

const flipOut = { span: 0.5, ease: 'in' };
const flipIn = { delay: 0.5, span: 0.5, ease: 'out' };
const FRONT = ['fBody', 'fHole', 'spark', 'spark2'];
const BACK = ['bBody', 'bHole', 'moon', 'zz'];

export default registerMorpCon(defineMorpCon({
  name: 'door-hanger',
  title: 'Door Hanger',
  category: 'trips',
  tier: 'paid',
  tags: ['door', 'hanger', 'privacy', 'hotel', 'housekeeping'],
  states: ['clean-room', 'do-not-disturb'],
  duration: 600,
  parts: {
    fBody: frontPart(body),
    fHole: frontPart(hole),
    spark: frontPart(sparkle(12, 15, 3.2, 1)),
    spark2: frontPart(sparkle(15, 10.8, 1.2, 0.4)),
    bBody: backPart(body),
    bHole: backPart(hole),
    moon: backPart(moon),
    zz: backPart(zz),
  },
  transitions: {
    'clean-room>do-not-disturb': {
      ...Object.fromEntries(FRONT.map((k) => [k, flipOut])),
      ...Object.fromEntries(BACK.map((k) => [k, flipIn])),
    },
    'do-not-disturb>clean-room': {
      ...Object.fromEntries(BACK.map((k) => [k, flipOut])),
      ...Object.fromEntries(FRONT.map((k) => [k, flipIn])),
    },
  },
}));
