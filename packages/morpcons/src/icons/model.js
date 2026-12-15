/** @mc-source  AI Model: unloaded → loading → ready — the ghost cube's edges draw in one by one, then a sparkle settles on the top face. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, sparkle } from '../shapes.js';

const T = [12, 2.5], UR = [20.5, 7], LR = [20.5, 17], Bt = [12, 21.5], LL = [3.5, 17], UL = [3.5, 7], C = [12, 11.5];
const edges = [[UL, T], [T, UR], [UR, C], [C, UL], [UL, LL], [C, Bt], [UR, LR], [LL, Bt], [Bt, LR]];
const S = [12, 7];

const parts = {
  ghost: { d: poly(UL, T, UR, LR, Bt, LL, UL), opacity: 0.3, loading: { opacity: 0 }, ready: { opacity: 0 } },
  ghostY: { d: poly(UL, C, UR), opacity: 0.3, loading: { opacity: 0 }, ready: { opacity: 0 } },
  ghostV: { d: line(C[0], C[1], Bt[0], Bt[1]), opacity: 0.3, loading: { opacity: 0 }, ready: { opacity: 0 } },
};
const draw = {}, undraw = {};
edges.forEach(([a, b], i) => {
  parts[`e${i}`] = { d: line(a[0], a[1], b[0], b[1]), draw: 0, loading: { draw: 1 }, ready: { draw: 1 } };
  draw[`e${i}`] = { delay: i * 0.07, span: 0.37, ease: 'out' };
  undraw[`e${i}`] = { delay: (edges.length - 1 - i) * 0.04, span: 0.6 };
});
parts.spark = { d: sparkle(S[0], S[1], 2.2, 0.7), origin: S, scale: 0, opacity: 0, rotate: -90, ready: { scale: 1, opacity: 1, rotate: 0 } };

export default registerMorpCon(defineMorpCon({
  name: 'model',
  title: 'AI Model',
  category: 'ai',
  tier: 'paid',
  tags: ['model', 'llm', 'cube', 'ai', 'weights', 'load'],
  states: ['unloaded', 'loading', 'ready'],
  duration: 640,
  parts,
  loops: {
    loading: (t) => {
      const out = {};
      edges.forEach((_, i) => {
        const w = 0.5 + 0.5 * Math.cos(((t / 1400) - i / edges.length) * Math.PI * 2);
        out[`e${i}`] = { opacity: 0.45 + 0.55 * w };
      });
      return out;
    },
  },
  transitions: {
    'unloaded>loading': { ...draw, ghost: { delay: 0.4, span: 0.6 }, ghostY: { delay: 0.4, span: 0.6 }, ghostV: { delay: 0.4, span: 0.6 } },
    'unloaded>ready': { ...draw, ghost: { delay: 0.4, span: 0.6 }, ghostY: { delay: 0.4, span: 0.6 }, ghostV: { delay: 0.4, span: 0.6 }, spark: { delay: 0.6, span: 0.4, ease: 'outBack' } },
    'loading>ready': { spark: { delay: 0.1, span: 0.9, ease: 'outBack' } },
    'ready>unloaded': { spark: { span: 0.35, ease: 'in' }, ...undraw, ghost: { span: 0.6 }, ghostY: { span: 0.6 }, ghostV: { span: 0.6 } },
  },
}));
