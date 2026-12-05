/** @mc-source  Air Purifier: off ↔ on — dust dots get pulled into the side grille and two clean airflow lines rise out of the top. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const wave = (x) => `M ${x} 6.5 C ${x - 1.3} 5.3 ${x + 1.3} 3.8 ${x} 2.5`;
const out = (x) => ({ d: wave(x), origin: [x, 6.5], draw: 0, opacity: 0, on: { draw: 1, opacity: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'air-purifier',
  title: 'Air Purifier',
  category: 'household',
  tier: 'paid',
  tags: ['air', 'purifier', 'filter', 'clean', 'allergy'],
  states: ['off', 'on'],
  duration: 600,
  parts: {
    body: { d: rect(6.5, 8.5, 11, 13, 3) },
    grille: { d: 'M 10 14 L 14 14 M 10 17 L 14 17' },
    dL: { d: circle(3.5, 13.5, 0.5), fill: 1, opacity: 0, x: -1, on: { x: 0, opacity: 1 } },
    dR: { d: circle(20.5, 17.5, 0.5), fill: 1, opacity: 0, x: 1, on: { x: 0, opacity: 1 } },
    w0: out(10),
    w1: out(14),
  },
  loops: {
    on: (t) => {
      const p = (t / 900) % 1;
      const q = (t / 900 + 0.5) % 1;
      return {
        dL: { x: p * 1.6, opacity: Math.min(1, (1 - p) * 2.5) },
        dR: { x: -q * 1.6, opacity: Math.min(1, (1 - q) * 2.5) },
        w0: { y: -0.5 * Math.sin(t / 300), opacity: 0.8 + 0.2 * Math.cos(t / 300) },
        w1: { y: -0.5 * Math.sin(t / 300 + 1.4), opacity: 0.8 + 0.2 * Math.cos(t / 300 + 1.4) },
      };
    },
  },
  transitions: {
    'off>on': {
      dL: { span: 0.6, ease: 'out' }, dR: { delay: 0.1, span: 0.6, ease: 'out' },
      w0: { delay: 0.35, span: 0.6, ease: 'out' }, w1: { delay: 0.45, span: 0.55, ease: 'out' },
    },
    'on>off': { w0: { span: 0.45 }, w1: { span: 0.45 }, dL: { span: 0.5 }, dR: { span: 0.5 } },
  },
}));
