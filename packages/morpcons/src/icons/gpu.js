/** @mc-source  Graphics Card: idle ↔ rendering — the two fans open into spinning blades and the connector tab pulses. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, line } from '../shapes.js';

const fan = (cx, on) => arc(cx, 11.5, 2.5, -90, on ? 200 : 270);

export default registerMorpCon(defineMorpCon({
  name: 'gpu',
  title: 'Graphics Card',
  category: 'hardware',
  tier: 'paid',
  tags: ['gpu', 'graphics card', 'video card', 'render', 'gaming', 'compute'],
  states: ['idle', 'rendering'],
  duration: 560,
  parts: {
    bracket: { d: line(2.5, 3, 2.5, 21) },
    card: { d: 'M 2.5 5.5 L 19.5 5.5 A 2 2 0 0 1 21.5 7.5 L 21.5 15.5 A 2 2 0 0 1 19.5 17.5 L 2.5 17.5' },
    tab: { d: 'M 8 17.5 L 8 20.5 L 15 20.5 L 15 17.5', origin: [11.5, 19] },
    fanL: { d: fan(8, false), origin: [8, 11.5], rendering: { d: fan(8, true), rotate: 180 } },
    fanR: { d: fan(16, false), origin: [16, 11.5], rendering: { d: fan(16, true), rotate: 290 } },
  },
  transitions: {
    'idle>rendering': {
      fanL: { ease: 'in' },
      fanR: { ease: 'in', delay: 0.08, span: 0.92 },
      tab: { delay: 0.5, span: 0.5, hop: 0.6 },
    },
    'rendering>idle': { fanL: { ease: 'out' }, fanR: { ease: 'out' } },
  },
  loops: {
    rendering: (t) => ({
      fanL: { rotate: t * 0.6 },
      fanR: { rotate: t * 0.6 },
      tab: { opacity: 0.75 + 0.25 * Math.cos(t / 200) },
    }),
  },
}));
