/** @mc-source  AI Write: idle → writing → done — the pen glides drawing a wavy line under a twinkling sparkle, then the line settles straight. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line, polygon, sparkle } from '../shapes.js';

// pen along the 45° axis, tip at T
const T = [9.5, 20];
const u = [Math.SQRT1_2, -Math.SQRT1_2], n = [Math.SQRT1_2, Math.SQRT1_2];
const at = (s, w) => [T[0] + u[0] * s + n[0] * w, T[1] + u[1] * s + n[1] * w];
const pen = polygon(T, at(4.5, 2.2), at(15, 2.2), at(15, -2.2), at(4.5, -2.2));
const band = line(...at(4.5, 2.2), ...at(4.5, -2.2));
const S = [7, 6.5];
const wave = (amp) => blob([[2.5, 20], [4, 20 - amp], [5.5, 20 + amp], [7, 20 - amp * 0.6], [8, 20]], { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'pen-sparkle',
  title: 'AI Write',
  category: 'ai',
  tier: 'free',
  tags: ['ai write', 'compose', 'draft', 'pen', 'generate', 'writer'],
  states: ['idle', 'writing', 'done'],
  revert: { done: 1800 },
  duration: 560,
  parts: {
    pen: { d: pen, origin: T },
    band: { d: band, origin: T },
    ink: { d: wave(0), draw: 0, writing: { d: wave(1.6), draw: 1 }, done: { d: wave(0), draw: 1 } },
    spark: { d: sparkle(S[0], S[1], 3.4, 1), origin: S, scale: 0.75, writing: { scale: 1 }, done: { scale: 1 } },
  },
  loops: {
    writing: (t) => {
      const a = (t / 700) * Math.PI * 2;
      return {
        pen: { x: Math.sin(a) * 0.8, y: Math.cos(a * 2) * 0.6 },
        band: { x: Math.sin(a) * 0.8, y: Math.cos(a * 2) * 0.6 },
        spark: { scale: 0.85 + 0.25 * (0.5 + 0.5 * Math.sin(a * 0.7)), rotate: Math.sin(a * 0.5) * 15 },
      };
    },
  },
  transitions: {
    'idle>writing': { ink: { span: 0.9, ease: 'linear' }, pen: { span: 0.9, ease: 'linear' }, spark: { span: 0.5, ease: 'outBack' } },
    'writing>done': { ink: { span: 0.7, ease: 'outBack' }, spark: { delay: 0.3, span: 0.7, pop: 0.35 } },
    'done>idle': { ink: { span: 0.5, ease: 'in' }, spark: { span: 0.5 } },
  },
}));
