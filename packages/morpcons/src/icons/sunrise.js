/** @mc-source  Night → Dawn → Day — the crescent moon sinks and fills out into a half sun on the horizon, which rises as a full, rayed sun. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob, ellipsePts, line, polar, sparkle } from '../shapes.js';

const N = 14;
const HZ = 18; // horizon height at night and dawn

// Crescent: outer arc of the moon plus the inner arc of the "bite", 14 points.
function crescent(cx, cy, r, bx, by, br, nOuter = 8) {
  // intersections of the two circles
  const dx = bx - cx, dy = by - cy, d = Math.hypot(dx, dy);
  const a = (r * r - br * br + d * d) / (2 * d), h = Math.sqrt(r * r - a * a);
  const mx = cx + (a * dx) / d, my = cy + (a * dy) / d;
  const p1 = [mx + (h * dy) / d, my - (h * dx) / d];
  const p2 = [mx - (h * dy) / d, my + (h * dx) / d];
  const ang = (p, x, y) => Math.atan2(p[1] - y, p[0] - x) * 180 / Math.PI;
  // outer arc goes the long way round (away from the bite), inner arc the short way back
  let o1 = ang(p1, cx, cy), o2 = ang(p2, cx, cy);
  const away = ang([cx - dx, cy - dy], cx, cy);
  const norm = (v) => ((v % 360) + 360) % 360;
  if (norm(away - o1) > norm(o2 - o1)) [o1, o2] = [o2, o1]; // make o1 → o2 (clockwise) pass "away"
  const span = norm(o2 - o1);
  const pts = [];
  for (let i = 0; i < nOuter; i++) {
    const [x, y] = polar(cx, cy, r, o1 + (span * i) / (nOuter - 1));
    pts.push(i === 0 || i === nOuter - 1 ? [x, y, 0] : [x, y]);
  }
  // inner arc from the end tip back to the start tip, on the bite circle (counter-clockwise)
  const pEnd = pts[nOuter - 1], pStart = pts[0];
  let i1 = ang(pEnd, bx, by), i2 = ang(pStart, bx, by);
  let ispan = norm(i1 - i2); // going counter-clockwise from i1 to i2
  const nInner = N - nOuter;
  for (let i = 1; i <= nInner; i++) pts.push(polar(bx, by, br, i1 - (ispan * i) / (nInner + 1)));
  return pts;
}
const moon = crescent(10.6, 9.2, 5.9, 14.2, 6, 5);

// Dawn: half a sun sitting on the horizon (sharp corners where it meets the ground).
const half = [];
for (let i = 0; i <= 8; i++) {
  const [x, y] = polar(12, HZ, 6.4, 180 + i * 22.5);
  half.push(i === 0 || i === 8 ? [x, y, 0] : [x, y]);
}
for (let i = 1; i <= 5; i++) half.push([18.4 - (12.8 * i) / 6, HZ, 0]);

// Day: the full sun, up in the sky.
const SUN = [12, 10.2, 4];
const full = ellipsePts(SUN[0], SUN[1], SUN[2], SUN[2], N);

const dawnA = align(half, moon);
const fullA = align(full, dawnA);

// Rays: 8 around the full sun; at dawn only the upper fan shows.
const dawnAngles = [-90, -58, -26, -26, -154, -154, -154, -122];
const rays = {};
for (let i = 0; i < 8; i++) {
  const a = -90 + i * 45;
  const da = dawnAngles[i];
  const showsAtDawn = ![3, 4, 5].includes(i);
  const [x1, y1] = polar(12, HZ, 8.4, da);
  const [x2, y2] = polar(12, HZ, 10.2, da);
  const [u1, v1] = polar(SUN[0], SUN[1], 6, a);
  const [u2, v2] = polar(SUN[0], SUN[1], 7.8, a);
  rays[`ray${i}`] = {
    d: line(x1, y1, x1, y1),
    draw: 0,
    opacity: 0,
    dawn: { d: line(x1, y1, x2, y2), draw: showsAtDawn ? 1 : 0, opacity: 1 },
    day: { d: line(u1, v1, u2, v2), draw: 1, opacity: 1 },
  };
}

export default registerMorpCon(defineMorpCon({
  name: 'sunrise',
  title: 'Night to Day',
  category: 'weather',
  tier: 'paid',
  tags: ['sunrise', 'sun', 'moon', 'night', 'dawn', 'day', 'morning', 'wake up', 'dark mode', 'light mode'],
  states: ['night', 'dawn', 'day'],
  duration: 720,
  parts: {
    body: { d: blob(moon), dawn: { d: blob(dawnA) }, day: { d: blob(fullA) } },
    horizon: { d: line(2.6, HZ, 21.4, HZ), day: { d: line(6, 21, 18, 21) } },
    star0: { d: sparkle(18.6, 4.4, 1.8, 0.5), origin: [18.6, 4.4], fill: 1, dawn: { scale: 0, opacity: 0 }, day: { scale: 0, opacity: 0 } },
    star1: { d: sparkle(19.8, 10, 1.3, 0.4), origin: [19.8, 10], fill: 1, dawn: { scale: 0, opacity: 0 }, day: { scale: 0, opacity: 0 } },
    ...rays,
  },
  transitions: {
    'night>dawn': {
      star0: { span: 0.35 },
      star1: { delay: 0.05, span: 0.35 },
      body: { delay: 0.1, span: 0.7, ease: 'inOut' },
      ...Object.fromEntries(Object.keys(rays).map((k, i) => [k, { delay: 0.6 + i * 0.02, span: 0.25, ease: 'out' }])),
    },
    'dawn>day': {
      body: { span: 0.7, ease: 'inOut', hop: 1 },
      horizon: { span: 0.6, ease: 'inOut' },
      ...Object.fromEntries(Object.keys(rays).map((k, i) => [k, { delay: i * 0.02, span: 0.7, ease: 'inOut' }])),
    },
    'day>night': {
      ...Object.fromEntries(Object.keys(rays).map((k) => [k, { span: 0.3 }])),
      body: { delay: 0.15, span: 0.8, ease: 'inOut' },
      horizon: { delay: 0.15, span: 0.7, ease: 'inOut' },
      star0: { delay: 0.65, span: 0.35, ease: 'outBack' },
      star1: { delay: 0.7, span: 0.3, ease: 'outBack' },
    },
    'night>day': {
      star0: { span: 0.3 },
      star1: { span: 0.3 },
      body: { delay: 0.1, span: 0.75, ease: 'inOut' },
      horizon: { delay: 0.1, span: 0.7, ease: 'inOut' },
      ...Object.fromEntries(Object.keys(rays).map((k, i) => [k, { delay: 0.55 + i * 0.03, span: 0.24, ease: 'out' }])),
    },
    'day>dawn': {
      ...Object.fromEntries(Object.keys(rays).map((k) => [k, { span: 0.6, ease: 'inOut' }])),
      body: { span: 0.8, ease: 'inOut' },
      horizon: { span: 0.7, ease: 'inOut' },
    },
    'dawn>night': {
      ...Object.fromEntries(Object.keys(rays).map((k) => [k, { span: 0.3 }])),
      body: { delay: 0.15, span: 0.75, ease: 'inOut' },
      star0: { delay: 0.6, span: 0.4, ease: 'outBack' },
      star1: { delay: 0.65, span: 0.35, ease: 'outBack' },
    },
  },
}));
