/** @mc-source  AI Code: idle → generating → done — the angle brackets open apart, code lines type in between and a sparkle pops on the corner. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, sparkle } from '../shapes.js';

const S = [19.5, 4.5];

export default registerMorpCon(defineMorpCon({
  name: 'code-sparkle',
  title: 'AI Code',
  category: 'ai',
  tier: 'paid',
  tags: ['ai code', 'generate', 'code', 'copilot', 'assistant', 'brackets'],
  states: ['idle', 'generating', 'done'],
  revert: { done: 1800 },
  duration: 540,
  parts: {
    left: { d: poly([10, 7], [5, 12], [10, 17]), generating: { d: poly([7.5, 7], [2.5, 12], [7.5, 17]) }, done: { d: poly([7.5, 7], [2.5, 12], [7.5, 17]) } },
    right: { d: poly([14, 7], [19, 12], [14, 17]), generating: { d: poly([16.5, 7], [21.5, 12], [16.5, 17]) }, done: { d: poly([16.5, 7], [21.5, 12], [16.5, 17]) } },
    c1: { d: line(9, 10, 15, 10), draw: 0, generating: { draw: 1 }, done: { draw: 1 } },
    c2: { d: line(9, 14, 12.5, 14), draw: 0, generating: { draw: 1 }, done: { draw: 1 } },
    spark: { d: sparkle(S[0], S[1], 2.5, 0.75), origin: S, scale: 0, opacity: 0, rotate: -60, done: { scale: 1, opacity: 1, rotate: 0 } },
  },
  loops: {
    generating: (t) => {
      const a = (t / 900) * Math.PI * 2;
      return { c1: { opacity: 0.35 + 0.65 * (0.5 + 0.5 * Math.cos(a)) }, c2: { opacity: 0.35 + 0.65 * (0.5 + 0.5 * Math.cos(a - 1.6)) } };
    },
  },
  transitions: {
    'idle>generating': { left: { span: 0.5, ease: 'outBack' }, right: { span: 0.5, ease: 'outBack' }, c1: { delay: 0.35, span: 0.35, ease: 'linear' }, c2: { delay: 0.65, span: 0.3, ease: 'linear' } },
    'generating>done': { spark: { delay: 0.2, span: 0.8, ease: 'outBack' } },
    'done>idle': { spark: { span: 0.35, ease: 'in' }, c2: { span: 0.3 }, c1: { delay: 0.1, span: 0.3 }, left: { delay: 0.3, span: 0.7 }, right: { delay: 0.3, span: 0.7 } },
  },
}));
