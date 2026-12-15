/** @mc-source  Prize Wheel: idle → spinning — the wheel whirls round while the pointer ticks against the passing segments. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar, polygon } from '../shapes.js';

const C = [12, 13.5];
const spoke = (a) => line(...polar(C[0], C[1], 1.6, a), ...polar(C[0], C[1], 8, a));

export default registerMorpCon(defineMorpCon({
  name: 'prize-wheel',
  title: 'Prize Wheel',
  category: 'games',
  tier: 'paid',
  tags: ['prize', 'wheel', 'spin', 'fortune', 'reward'],
  states: ['idle', 'spinning'],
  duration: 700,
  parts: {
    rim: { d: circle(C[0], C[1], 8) },
    spokes: { d: [30, 90, 150, 210, 270, 330].map(spoke).join(' '), origin: C, spinning: { rotate: 360 } },
    hub: { d: circle(C[0], C[1], 1.2), fill: 1 },
    pointer: { d: polygon([9.8, 2.5], [14.2, 2.5], [12, 6.5]), fill: 1, origin: [12, 2.5] },
  },
  timing: { spokes: { ease: 'in' } },
  loops: {
    spinning: (t) => ({ spokes: { rotate: t * 0.6 }, pointer: { rotate: 10 * Math.max(0, Math.sin(t / 50)) * (Math.sin(t / 50) > 0.7 ? 1 : 0.3) } }),
  },
  transitions: {
    'idle>spinning': { spokes: { span: 1, ease: 'in' }, pointer: { span: 1, wiggle: 12 } },
    'spinning>idle': { spokes: { span: 1, ease: 'out' }, pointer: { span: 1, wiggle: 8 } },
  },
}));
