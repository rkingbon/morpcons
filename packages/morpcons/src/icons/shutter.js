/** @mc-source  Shutter: idle → capture — the aperture blades snap shut, then reopen. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar } from '../shapes.js';

const R = 9;
// Blade edge i starts at a vertex of the inner hexagon (radius ri) and runs
// along the hexagon edge direction until it meets the outer ring.
function blade(i, ri, spin = 0) {
  const a = i * 60 + spin - 90;
  const [vx, vy] = polar(0, 0, ri, a);
  const dir = ((a + 120) * Math.PI) / 180;
  const dx = Math.cos(dir);
  const dy = Math.sin(dir);
  const vd = vx * dx + vy * dy;
  const t = -vd + Math.sqrt(vd * vd - (vx * vx + vy * vy) + R * R);
  return line(12 + vx, 12 + vy, 12 + vx + dx * t, 12 + vy + dy * t);
}

const blades = {};
for (let i = 0; i < 6; i++) blades[`b${i}`] = { d: blade(i, 4.2), capture: { d: blade(i, 1.6, 40) } };

export default registerMorpCon(defineMorpCon({
  name: 'shutter',
  title: 'Shutter',
  category: 'camera',
  tier: 'paid',
  tags: ['shutter', 'aperture', 'camera', 'capture', 'photo', 'snap', 'lens', 'screenshot'],
  states: ['idle', 'capture'],
  revert: { capture: 500 },
  duration: 320,
  parts: {
    ring: { d: circle(12, 12, R) },
    ...blades,
  },
  timing: Object.fromEntries(Object.keys(blades).map((k) => [k, { ease: 'out' }])),
  transitions: {
    'idle>capture': { ring: { pop: 0.08 } },
    'capture>idle': {
      duration: 420,
      ...Object.fromEntries(Object.keys(blades).map((k) => [k, { ease: 'out' }])),
    },
  },
}));
