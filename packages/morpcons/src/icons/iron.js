/** @mc-source  Iron: cold → hot — the heat light comes on, the iron glides forward and steam wisps rise off its nose. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const wisp = (x) => `M ${x} 7.5 C ${x - 1.4} 6.6 ${x + 1.4} 5 ${x} 3.5`;

const body = 'M 3 16.5 L 21 16.5 C 20.5 12 17.5 9.5 12.5 9.5 L 3 9.5 Z';
const handle = 'M 6 9.5 L 6 6.5 C 6 5.6 6.6 5 7.5 5 L 15.5 5';
const glide = { x: 1 };
const puffs = [17, 20];

export default registerMorpCon(defineMorpCon({
  name: 'iron',
  title: 'Iron',
  category: 'household',
  tier: 'paid',
  tags: ['iron', 'ironing', 'steam', 'clothes', 'press'],
  states: ['cold', 'hot'],
  duration: 600,
  parts: {
    body: { d: body, hot: glide },
    handle: { d: handle, hot: glide },
    light: { d: circle(8, 13, 1.1), fill: 0, hot: { ...glide, fill: 1 } },
    ...Object.fromEntries(puffs.map((x, i) => [`p${i}`, { d: wisp(x), draw: 0, hot: { draw: 1 } }])),
  },
  loops: {
    hot: (t) => Object.fromEntries(puffs.map((_, i) => [`p${i}`, { opacity: 0.65 + 0.35 * Math.cos(t / 260 - i * 1.8), y: -0.4 - 0.4 * Math.sin(t / 260 - i * 1.8) }])),
  },
  transitions: {
    'cold>hot': {
      light: { span: 0.3, pop: 0.4 },
      body: { delay: 0.2, span: 0.5, ease: 'inOut' }, handle: { delay: 0.2, span: 0.5, ease: 'inOut' },
      p0: { delay: 0.45, span: 0.45, ease: 'out' }, p1: { delay: 0.55, span: 0.45, ease: 'out' },
    },
    'hot>cold': { p0: { span: 0.3 }, p1: { span: 0.3 }, body: { delay: 0.2, span: 0.5 }, handle: { delay: 0.2, span: 0.5 }, light: { delay: 0.6, span: 0.4 } },
  },
}));
