/** @mc-source  Tide: low ↔ high — the waves climb up the marker pole past its ticks and the arrow beside it flips from down to up. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
const wave = (y, a) => {
  let d = `M 2 ${f(y)}`;
  for (let i = 0; i < 4; i++) {
    const x0 = 2 + i * 5, s = i % 2 ? a : -a;
    d += ` C ${f(x0 + 1.8)} ${f(y + s)} ${f(x0 + 3.2)} ${f(y + s)} ${f(x0 + 5)} ${f(y)}`;
  }
  return d;
};
const LOW = [17.5, 21];
const HIGH = [11, 14.5];

export default registerMorpCon(defineMorpCon({
  name: 'tide',
  title: 'Tide',
  category: 'sky',
  tier: 'paid',
  tags: ['tide', 'sea', 'ocean', 'coast', 'level'],
  states: ['low', 'high'],
  duration: 750,
  parts: {
    sea: { role: 'mask', d: wave(LOW[0], 0.8), maskWidth: 2.6, high: { d: wave(HIGH[0], 0.8) } },
    pole: { d: line(6, 3, 6, 21.5), mask: 'sea' },
    k1: { d: line(6, 6, 8.5, 6), mask: 'sea' },
    k2: { d: line(6, 9.5, 8, 9.5), mask: 'sea' },
    k3: { d: line(6, 13, 8.5, 13), mask: 'sea' },
    w1: { d: wave(LOW[0], 0.8), high: { d: wave(HIGH[0], 0.8) } },
    w2: { d: wave(LOW[1], 0.6), high: { d: wave(HIGH[1], 0.8) } },
    shaft: { d: line(17.5, 3, 17.5, 9.5) },
    head: { d: poly([15, 7], [17.5, 9.5], [20, 7]), high: { d: poly([15, 5.5], [17.5, 3], [20, 5.5]) } },
  },
  transitions: {
    'low>high': { sea: { span: 0.8 }, w1: { span: 0.8 }, w2: { delay: 0.1, span: 0.85 }, head: { delay: 0.45, span: 0.55, ease: 'outBack' } },
    'high>low': { sea: { span: 0.8 }, w1: { span: 0.8 }, w2: { span: 0.75 }, head: { delay: 0.45, span: 0.55, ease: 'outBack' } },
  },
  loops: {
    high: (t) => { const s = 0.5 * Math.sin(t / 420); return { w1: { x: s }, sea: { x: s }, w2: { x: -s } }; },
    low: (t) => { const s = 0.5 * Math.sin(t / 420); return { w1: { x: s }, sea: { x: s }, w2: { x: -s } }; },
  },
}));
