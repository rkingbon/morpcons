/** @mc-source  Weather: sunny → cloudy → rainy → stormy — the sun ducks behind a cloud, the cloud rises and rains, then a drop turns into a bolt. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, polar } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
// upper intersection of two circles
function meet([x1, y1, r1], [x2, y2, r2]) {
  const dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy);
  const a = (r1 * r1 - r2 * r2 + d * d) / (2 * d);
  const h = Math.sqrt(r1 * r1 - a * a);
  const mx = x1 + (a * dx) / d, my = y1 + (a * dy) / d;
  const p = [mx + (h * dy) / d, my - (h * dx) / d];
  const q = [mx - (h * dy) / d, my + (h * dx) / d];
  return p[1] < q[1] ? p : q;
}
const ang = ([cx, cy], [x, y]) => (Math.atan2(y - cy, x - cx) * 180) / Math.PI;
const span = (c, a, b) => (((ang(c, b) - ang(c, a)) % 360) + 360) % 360;
const L = [7, 16, 3], T = [12, 12.5, 4.5], R = [17, 15.5, 3.5];
const pA = [7, 19], pB = meet(L, T), pC = meet(T, R), pD = [17, 19];
const arcTo = (c, from, to) => `A ${c[2]} ${c[2]} 0 ${span(c, from, to) > 180 ? 1 : 0} 1 ${f(to[0])} ${f(to[1])}`;
const cloud = `M ${f(pD[0])} ${f(pD[1])} L ${f(pA[0])} ${f(pA[1])} ${arcTo(L, pA, pB)} ${arcTo(T, pB, pC)} ${arcTo(R, pC, pD)} Z`;

// sun: center + ray radii per state
const SUN = {
  sunny: { c: [12, 12], r: 4.5, r1: 7, r2: 9.5 },
  cloudy: { c: [8.5, 8.5], r: 3.2, r1: 5.2, r2: 6.7 },
  hidden: { c: [11, 11], r: 2.5, r1: 3.5, r2: 4 },
};
const rays = {};
for (let i = 0; i < 8; i++) {
  const a = i * 45;
  const ray = (s) => { const [x1, y1] = polar(s.c[0], s.c[1], s.r1, a); const [x2, y2] = polar(s.c[0], s.c[1], s.r2, a); return line(x1, y1, x2, y2); };
  rays[`ray${i}`] = {
    d: ray(SUN.sunny),
    mask: 'cut',
    cloudy: { d: ray(SUN.cloudy) },
    rainy: { d: ray(SUN.hidden), opacity: 0 },
    stormy: { d: ray(SUN.hidden), opacity: 0 },
  };
}
const sunC = (s) => circle(s.c[0], s.c[1], s.r);

// rain streaks; the middle one is a 4-point line so it can bend into a bolt
const streak = (x) => line(x, 17.5, x - 1, 20.5);
const midRain = poly([13, 17.2], [12.5, 18.6], [12.33, 19.1], [11.8, 20.6]);
const bolt = poly([13.2, 16.6], [10.6, 19.4], [13.6, 19.4], [11.4, 22]);

const up = { y: -3.5 };
export default registerMorpCon(defineMorpCon({
  name: 'weather',
  title: 'Weather',
  category: 'weather',
  tier: 'paid',
  tags: ['weather', 'forecast', 'sun', 'cloud', 'rain', 'storm', 'lightning', 'climate', 'sunny'],
  states: ['sunny', 'cloudy', 'rainy', 'stormy'],
  duration: 620,
  parts: {
    cut: { role: 'mask', d: cloud, fill: 1, maskWidth: 2, opacity: 0, x: 5, cloudy: { opacity: 1, x: 0 }, rainy: { opacity: 1, x: 0, ...up }, stormy: { opacity: 1, x: 0, ...up } },
    sun: { d: sunC(SUN.sunny), mask: 'cut', cloudy: { d: sunC(SUN.cloudy) }, rainy: { d: sunC(SUN.hidden), opacity: 0 }, stormy: { d: sunC(SUN.hidden), opacity: 0 } },
    ...rays,
    cloud: { d: cloud, opacity: 0, x: 5, cloudy: { opacity: 1, x: 0 }, rainy: { opacity: 1, x: 0, ...up }, stormy: { opacity: 1, x: 0, ...up } },
    rainL: { d: streak(9), draw: 0, rainy: { draw: 1 } },
    rainM: { d: midRain, draw: 0, rainy: { draw: 1 }, stormy: { d: bolt, draw: 1 } },
    rainR: { d: streak(17), draw: 0, rainy: { draw: 1 } },
  },
  timing: {
    ...Object.fromEntries(Object.keys(rays).map((k, i) => [k, { delay: i * 0.025, span: 0.7 }])),
  },
  transitions: {
    'sunny>cloudy': { cut: { delay: 0.35, span: 0.65, ease: 'out' }, cloud: { delay: 0.35, span: 0.65, ease: 'out' }, sun: { span: 0.6 } },
    'cloudy>rainy': {
      cut: { span: 0.6 }, cloud: { span: 0.6 }, sun: { span: 0.5 },
      rainL: { delay: 0.45, span: 0.4, ease: 'out' }, rainM: { delay: 0.55, span: 0.4, ease: 'out' }, rainR: { delay: 0.6, span: 0.4, ease: 'out' },
    },
    'rainy>stormy': { rainL: { span: 0.4 }, rainR: { span: 0.4 }, rainM: { delay: 0.2, span: 0.6, ease: 'outBack' }, cloud: { delay: 0.5, span: 0.5, shake: 0.8 }, cut: { delay: 0.5, span: 0.5, shake: 0.8 } },
    'stormy>sunny': {
      rainM: { span: 0.35 },
      cloud: { delay: 0.1, span: 0.4, ease: 'in' }, cut: { delay: 0.1, span: 0.4, ease: 'in' },
      sun: { delay: 0.35, span: 0.65, ease: 'outBack' },
      ...Object.fromEntries(Object.keys(rays).map((k, i) => [k, { delay: 0.38 + i * 0.03, span: 0.4, ease: 'outBack' }])),
    },
  },
}));
