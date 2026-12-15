/** @mc-source  Smart Quotes: straight ↔ curly — two straight tick marks bend into curving tails and swell round heads, becoming typographic quote marks. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const XS = [8.5, 15.5];
const straight = (x) => `M ${x} 6 C ${x} 8.5 ${x} 11 ${x} 13.5`;
const curly = (x) => `M ${x + 1.6} 8.5 C ${x + 1.8} 12 ${x + 0.6} 14.8 ${x - 2.2} 16.5`;
const parts = {};
XS.forEach((x, i) => {
  parts[`t${i}`] = { d: straight(x), origin: [x, 10], curly: { d: curly(x) } };
  parts[`h${i}`] = { d: circle(x, 8.5, 1.6), fill: 1, origin: [x, 8.5], opacity: 0, scale: 0.2, curly: { opacity: 1, scale: 1 } };
});

export default registerMorpCon(defineMorpCon({
  name: 'smart-quotes',
  title: 'Smart Quotes',
  category: 'text',
  tier: 'paid',
  tags: ['smart quotes', 'curly quotes', 'typography', 'autoformat', 'quotes', 'punctuation'],
  states: ['straight', 'curly'],
  duration: 600,
  parts,
  timing: {
    t0: { span: 0.7, ease: 'outBack' },
    t1: { delay: 0.12, span: 0.7, ease: 'outBack' },
    h0: { delay: 0.25, span: 0.6, ease: 'outBack' },
    h1: { delay: 0.37, span: 0.6, ease: 'outBack' },
  },
  transitions: {
    'curly>straight': { h0: { delay: 0, span: 0.4 }, h1: { delay: 0, span: 0.4 }, t0: { delay: 0.25, span: 0.7 }, t1: { delay: 0.3, span: 0.7 } },
  },
}));
