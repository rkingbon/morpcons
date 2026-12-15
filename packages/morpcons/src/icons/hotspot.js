/** @mc-source  Hotspot: off ↔ on — the slash lifts and arcs draw out of the phone one at a time. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line, rect } from '../shapes.js';

const slash = line(3.5, 3.5, 20.5, 20.5);
const C = [12, 11.5];

export default registerMorpCon(defineMorpCon({
  name: 'hotspot',
  title: 'Hotspot',
  category: 'networks',
  tier: 'free',
  tags: ['hotspot', 'tethering', 'share wifi', 'phone', 'internet', 'mobile'],
  states: ['off', 'on'],
  duration: 520,
  parts: {
    gap: { role: 'mask', d: slash, maskWidth: 2.6, draw: 1, on: { draw: 0 } },
    phone: { d: rect(7.5, 11, 9, 10.5, 2), mask: 'gap' },
    home: { d: circle(12, 18, 0.5), fill: 1, mask: 'gap' },
    a1: { d: arc(C[0], C[1], 4, 228, 312), origin: C, mask: 'gap', opacity: 0.35, on: { opacity: 1 } },
    a2: { d: arc(C[0], C[1], 8, 230, 310), origin: C, mask: 'gap', opacity: 0.35, on: { opacity: 1 } },
    slash: { d: slash, draw: 1, on: { draw: 0 } },
  },
  loops: {
    on: (t) => {
      const out = {};
      ['a1', 'a2'].forEach((k, i) => {
        const v = Math.pow(Math.max(0, Math.cos(2 * Math.PI * (t / 1500 - i * 0.2))), 2);
        out[k] = { opacity: 1 - 0.55 * (1 - v) };
      });
      return out;
    },
  },
  transitions: {
    'off>on': {
      slash: { span: 0.45 },
      gap: { span: 0.45 },
      a1: { delay: 0.3, span: 0.4, ease: 'out', pop: 0.12 },
      a2: { delay: 0.5, span: 0.4, ease: 'out', pop: 0.08 },
    },
    'on>off': { slash: { ease: 'out', span: 0.7 }, gap: { ease: 'out', span: 0.7 }, a2: { span: 0.5 }, a1: { delay: 0.15, span: 0.5 } },
  },
}));
