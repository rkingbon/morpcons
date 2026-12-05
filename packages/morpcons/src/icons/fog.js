/** @mc-source  Fog: clear ↔ foggy — three wavy bands slide in from the sides and stack while the sun sinks to a half disc behind them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, line, polar } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
// one S-shaped band from x0 to x1 at height y, amplitude a (0 = straight)
const wave = (x0, x1, y, a) => {
  const m = (x0 + x1) / 2, q = (x1 - x0) / 6;
  return `M ${f(x0)} ${f(y)} C ${f(x0 + q)} ${f(y - a)} ${f(m - q)} ${f(y - a)} ${f(m)} ${f(y)} C ${f(m + q)} ${f(y + a)} ${f(x1 - q)} ${f(y + a)} ${f(x1)} ${f(y)}`;
};
const ray = (c, a, r1, r2) => { const [x1, y1] = polar(c[0], c[1], r1, a); const [x2, y2] = polar(c[0], c[1], r2, a); return line(x1, y1, x2, y2); };
const CLR = [12, 9.5], FOG = [12, 11.5];

const rays = {};
for (let i = 0; i < 8; i++) {
  const a = 180 + i * 45;
  const up = i <= 4; // 180°…360° stay above the fog
  rays[`r${i}`] = up
    ? { d: ray(CLR, a, 6, 7.5), foggy: { d: ray(FOG, a, 7.5, 9) } }
    : { d: ray(CLR, a, 6, 7.5), foggy: { d: ray(CLR, a, 5, 5.5), opacity: 0 } };
}
const rk = Object.keys(rays);
const band = (y0, x0, x1, side) => ({ d: wave(x0, x1, y0, 0), x: side * 6, opacity: 0, foggy: { d: wave(x0, x1, y0, 1.4), x: 0, opacity: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'fog',
  title: 'Fog',
  category: 'sky',
  tier: 'free',
  tags: ['fog', 'mist', 'haze', 'visibility', 'weather'],
  states: ['clear', 'foggy'],
  duration: 620,
  parts: {
    sun: { d: arc(CLR[0], CLR[1], 4, 180, 540), foggy: { d: arc(FOG[0], FOG[1], 5, 180, 360) } },
    ...rays,
    b1: band(11.5, 3, 21, -1),
    b2: band(15.5, 3, 21, 1),
    b3: { d: wave(5, 19, 20, 0), foggy: { d: wave(5, 19, 19.5, 1.4) } },
  },
  timing: Object.fromEntries(rk.map((k) => [k, { span: 0.6 }])),
  transitions: {
    'clear>foggy': {
      sun: { span: 0.7 },
      b1: { delay: 0.2, span: 0.8, ease: 'out' }, b2: { delay: 0.3, span: 0.7, ease: 'out' }, b3: { delay: 0.1, span: 0.7 },
    },
    'foggy>clear': {
      b1: { span: 0.6, ease: 'in' }, b2: { span: 0.55, ease: 'in' }, b3: { span: 0.7 },
      sun: { delay: 0.25, span: 0.75, ease: 'outBack' },
      ...Object.fromEntries(rk.map((k, i) => [k, { delay: 0.35 + i * 0.03, span: 0.4, ease: 'out' }])),
    },
  },
  loops: {
    foggy: (t) => {
      const s = (ph) => Math.sin(t / 900 + ph);
      return { b1: { x: 0.7 * s(0) }, b2: { x: 0.7 * s(2.1) }, b3: { x: 0.7 * s(4.2) } };
    },
  },
}));
