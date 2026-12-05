/** @mc-source  Air Quality: good ↔ poor — the gauge needle swings over to the right as two hazy smog lines drift in above. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line, polar } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
const wave = (x0, x1, y, a) => {
  const m = (x0 + x1) / 2, q = (x1 - x0) / 6;
  return `M ${f(x0)} ${f(y)} C ${f(x0 + q)} ${f(y - a)} ${f(m - q)} ${f(y - a)} ${f(m)} ${f(y)} C ${f(m + q)} ${f(y + a)} ${f(x1 - q)} ${f(y + a)} ${f(x1)} ${f(y)}`;
};
const H = [12, 19];
const needle = (a) => { const [x, y] = polar(H[0], H[1], 6, a); return line(H[0], H[1], x, y); };

export default registerMorpCon(defineMorpCon({
  name: 'air-quality',
  title: 'Air Quality',
  category: 'sky',
  tier: 'paid',
  tags: ['air', 'quality', 'aqi', 'pollution', 'smog'],
  states: ['good', 'poor'],
  duration: 620,
  parts: {
    dial: { d: arc(H[0], H[1], 9, 180, 360) },
    base: { d: line(3, 19, 21, 19) },
    needle: { d: needle(225), poor: { d: needle(315) } },
    haze1: { d: wave(6, 18, 4.5, 0), draw: 0, poor: { d: wave(6, 18, 4.5, 1.2), draw: 1 } },
    haze2: { d: wave(4, 15, 7.5, 0), draw: 0, opacity: 0, poor: { d: wave(9, 20, 7.5, 1.2), draw: 1, opacity: 1 } },
  },
  transitions: {
    'good>poor': {
      needle: { span: 0.7, ease: 'outBack' },
      haze1: { delay: 0.35, span: 0.65, ease: 'out' }, haze2: { delay: 0.45, span: 0.55, ease: 'out' },
    },
    'poor>good': { haze1: { span: 0.45 }, haze2: { span: 0.4 }, needle: { delay: 0.2, span: 0.8, ease: 'outBack' } },
  },
  loops: {
    poor: (t) => ({ haze1: { x: 0.8 * Math.sin(t / 800) }, haze2: { x: 0.8 * Math.sin(t / 800 + 2.5) } }),
  },
}));
