/** @mc-source  Radar: a sweep line turns with a fading wedge behind it; blips light up as it passes. */
import { defineLoader, registerLoader } from '../loader.js';
import { circle, line, polar } from '../shapes.js';

const R = 9;
const r = 7.6; // sweep and wedge stay inside the scope ring

// Wedge trailing behind the 12 o'clock sweep line (angles in degrees, clockwise).
function wedge(span) {
  const [x0, y0] = polar(12, 12, r, -90 - span);
  const [x1, y1] = polar(12, 12, r, -90);
  return `M 12 12 L ${x0.toFixed(3)} ${y0.toFixed(3)} A ${r} ${r} 0 0 1 ${x1.toFixed(3)} ${y1.toFixed(3)} Z`;
}

const blips = [
  { a: -35, d: 5, r: 1.2 },
  { a: 150, d: 4, r: 0.9 },
];

// Brightness of a blip given how far (0–1 of a turn) the sweep has passed it:
// a quick flash on contact, then a long afterglow.
function glow(t) {
  if (t < 0.03) return t / 0.03;
  return Math.pow(1 - (t - 0.03) / 0.97, 2.5);
}

export default registerLoader(defineLoader({
  name: 'radar',
  title: 'Radar',
  category: 'pulse',
  tier: 'paid',
  tags: ['radar', 'sweep', 'scan', 'search', 'sonar', 'detect', 'locate'],
  duration: 2000,
  still: 0.2,
  parts: {
    scope: { d: circle(12, 12, R), opacity: 0.3 },
    wide: { d: wedge(70), fill: 1, opacity: 0.12 },
    near: { d: wedge(30), fill: 1, opacity: 0.16 },
    sweep: { d: line(12, 12, 12, 12 - r) },
    ...Object.fromEntries(blips.map((b, i) => {
      const [x, y] = polar(12, 12, b.d, b.a);
      return [`b${i}`, { d: circle(x, y, b.r), fill: 1, opacity: 0.1 }];
    })),
  },
  frame(p) {
    const rot = p * 360;
    const out = { wide: { rotate: rot }, near: { rotate: rot }, sweep: { rotate: rot } };
    blips.forEach((b, i) => {
      const passed = (((rot - 90 - b.a) % 360) + 360) % 360 / 360;
      out[`b${i}`] = { opacity: 0.1 + 0.9 * glow(passed) };
    });
    return out;
  },
}));
