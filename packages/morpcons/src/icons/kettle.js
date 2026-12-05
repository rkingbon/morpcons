/** @mc-source  Kettle: idle ↔ boiling — the lid rattles on top while two jets of steam curl up out of the spout. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const steam = (x, y0, y1) => `M ${x} ${y0} C ${x - 1.2} ${y0 - (y0 - y1) * 0.3} ${x + 1.2} ${y0 - (y0 - y1) * 0.7} ${x} ${y1}`;
const puff = (x, y0, y1) => ({ d: steam(x, y0, y1), origin: [x, y0], draw: 0, opacity: 0, boiling: { draw: 1, opacity: 1 } });
const L = [12, 9];

export default registerMorpCon(defineMorpCon({
  name: 'kettle',
  title: 'Kettle',
  category: 'household',
  tier: 'paid',
  tags: ['kettle', 'boil', 'tea', 'water', 'kitchen'],
  states: ['idle', 'boiling'],
  duration: 620,
  parts: {
    body: { d: 'M 6.5 20.5 L 17.5 20.5 C 17.5 15 17 11 15.5 9 L 8.5 9 C 7 11 6.5 15 6.5 20.5 Z' },
    handle: { d: 'M 16.8 11.2 C 21.2 11.2 21.2 17.8 17.4 17.8' },
    spout: { d: line(7.3, 12.8, 4, 10.3) },
    lid: { d: 'M 9.5 9 C 9.5 7.3 14.5 7.3 14.5 9', origin: L },
    knob: { d: circle(12, 5.7, 0.5), fill: 1, origin: L },
    s0: puff(3.6, 7.8, 3.6),
    s1: puff(6.6, 6.6, 2.8),
  },
  loops: {
    boiling: (t) => ({
      lid: { rotate: 4 * Math.sin(t / 55) * (Math.sin(t / 400) > 0 ? 1 : 0.2) },
      knob: { rotate: 4 * Math.sin(t / 55) * (Math.sin(t / 400) > 0 ? 1 : 0.2), y: -0.3 * Math.abs(Math.sin(t / 55)) },
      s0: { y: -0.5 * Math.sin(t / 280), opacity: 0.75 + 0.25 * Math.cos(t / 280) },
      s1: { y: -0.5 * Math.sin(t / 280 + 1.4), opacity: 0.75 + 0.25 * Math.cos(t / 280 + 1.4) },
    }),
  },
  transitions: {
    'idle>boiling': {
      lid: { span: 0.6, wiggle: 8 },
      knob: { span: 0.6, wiggle: 8 },
      s0: { delay: 0.25, span: 0.6, ease: 'out' },
      s1: { delay: 0.4, span: 0.6, ease: 'out' },
    },
    'boiling>idle': { s0: { span: 0.5 }, s1: { delay: 0.1, span: 0.5 } },
  },
}));
