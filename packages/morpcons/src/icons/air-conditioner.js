/** @mc-source  Air Conditioner: off ↔ on — the vent flap drops open, the status light comes on and three cool airflow lines blow downward. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const wave = (x) => `M ${x} 15.5 C ${x - 1.4} 17 ${x + 1.4} 18.8 ${x} 20.5`;
const air = (x) => ({ d: wave(x), origin: [x, 15.5], draw: 0, opacity: 0, on: { draw: 1, opacity: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'air-conditioner',
  title: 'Air Conditioner',
  category: 'household',
  tier: 'paid',
  tags: ['air-conditioner', 'ac', 'cooling', 'aircon', 'hvac'],
  states: ['off', 'on'],
  duration: 560,
  parts: {
    body: { d: rect(2.5, 4, 19, 8.5, 2.5) },
    flap: { d: line(6.5, 9.3, 17.5, 9.3), on: { d: line(6, 12.5, 18, 13.8) } },
    led: { d: circle(18, 7, 0.6), fill: 1, opacity: 0.35, on: { opacity: 1 } },
    a0: air(7.5),
    a1: air(12),
    a2: air(16.5),
  },
  loops: {
    on: (t) => ({
      a0: { y: 0.6 * Math.sin(t / 260), opacity: 0.8 + 0.2 * Math.sin(t / 260) },
      a1: { y: 0.6 * Math.sin(t / 260 - 0.8), opacity: 0.8 + 0.2 * Math.sin(t / 260 - 0.8) },
      a2: { y: 0.6 * Math.sin(t / 260 - 1.6), opacity: 0.8 + 0.2 * Math.sin(t / 260 - 1.6) },
    }),
  },
  transitions: {
    'off>on': {
      flap: { span: 0.45, ease: 'outBack' },
      led: { span: 0.3 },
      a0: { delay: 0.3, span: 0.55, ease: 'out' },
      a1: { delay: 0.38, span: 0.55, ease: 'out' },
      a2: { delay: 0.45, span: 0.55, ease: 'out' },
    },
    'on>off': {
      a0: { span: 0.4 }, a1: { span: 0.4 }, a2: { span: 0.4 },
      flap: { delay: 0.35, span: 0.65 },
      led: { delay: 0.6, span: 0.4 },
    },
  },
}));
