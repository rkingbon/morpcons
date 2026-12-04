/** @mc-source  Fence: idle ↔ built — two posts and a half rail stand first, then the pointed pickets draw up in turn and the rails close across behind them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const XS = [6, 12, 18];
// pointed picket (narrow pencil outline)
const picket = (x) => `M ${x - 0.3} 20 L ${x - 0.3} 8.5 L ${x} 5.5 L ${x + 0.3} 8.5 L ${x + 0.3} 20 Z`;

const parts = {
  ground: { d: line(2, 21.5, 22, 21.5) },
  ra: { d: line(6, 9, 18, 9), draw: 0, built: { draw: 1 } },
  rb: { d: line(6, 16, 18, 16), draw: 0.5, built: { draw: 1 } },
};
const up = {};
XS.forEach((x, i) => {
  const post = i !== 1;
  parts[`p${i}`] = { d: picket(x), draw: post ? 1 : 0, opacity: post ? 1 : 0, built: { draw: 1, opacity: 1 } };
  up[`p${i}`] = { delay: [0, 0.3, 0.15][i] + 0.1, span: 0.5, ease: 'out' };
});

export default registerMorpCon(defineMorpCon({
  name: 'fence',
  title: 'Fence',
  category: 'architecture',
  tier: 'paid',
  tags: ['fence', 'picket', 'yard', 'boundary', 'garden'],
  states: ['idle', 'built'],
  duration: 650,
  parts,
  transitions: {
    'idle>built': { ...up, ra: { delay: 0.35, span: 0.55, ease: 'out' }, rb: { delay: 0.2, span: 0.55, ease: 'out' } },
    'built>idle': { ra: { span: 0.4 }, rb: { span: 0.4 }, p1: { delay: 0.2, span: 0.5, ease: 'in' } },
  },
}));
