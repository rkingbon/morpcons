/** @mc-source  Mop: idle → mopping — the mop drags across, its strands swish back in a curve and a wet shine streak appears behind it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const strand = (x, bend) => `M ${x} 16.5 C ${x} 18 ${x - bend * 0.5} 19.5 ${x - bend} 21`;
const X = [9.5, 12, 14.5];
const slide = { x: 2 };

export default registerMorpCon(defineMorpCon({
  name: 'mop',
  title: 'Mop',
  category: 'household',
  tier: 'paid',
  tags: ['mop', 'floor', 'clean', 'wet', 'chores'],
  states: ['idle', 'mopping'],
  duration: 600,
  parts: {
    handle: { d: line(15, 3, 12, 14), mopping: slide },
    band: { d: rect(8, 14, 8, 2.5, 1.25), mopping: slide },
    ...Object.fromEntries(X.map((x, i) => [`s${i}`, { d: strand(x, (i - 1) * 0.6), mopping: { d: strand(x, 2.5 + (i - 1) * 0.4), ...slide } }])),
    shine: { d: line(3, 21, 3, 21), opacity: 0, mopping: { d: line(2.5, 21, 7, 21), opacity: 0.5 } },
  },
  loops: {
    mopping: (t) => {
      const x = 0.8 * Math.sin(t / 200);
      return Object.fromEntries(['handle', 'band', 's0', 's1', 's2'].map((k) => [k, { x }]));
    },
  },
  transitions: {
    'idle>mopping': {
      handle: { span: 0.5, ease: 'inOut' }, band: { span: 0.5, ease: 'inOut' },
      s0: { delay: 0.05, span: 0.6, ease: 'outBack' }, s1: { delay: 0.1, span: 0.6, ease: 'outBack' }, s2: { delay: 0.15, span: 0.6, ease: 'outBack' },
      shine: { delay: 0.45, span: 0.55, ease: 'out' },
    },
    'mopping>idle': { shine: { span: 0.4 }, handle: { span: 0.5 }, band: { span: 0.5 }, s0: { span: 0.6, ease: 'outBack' }, s1: { span: 0.6, ease: 'outBack' }, s2: { span: 0.6, ease: 'outBack' } },
  },
}));
