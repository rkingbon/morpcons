/** @mc-source  Steering Wheel: straight ↔ turning — the spokes and hub turn a quarter turn inside the rim. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const turn = { turning: { rotate: -70 } };

export default registerMorpCon(defineMorpCon({
  name: 'steering-wheel',
  title: 'Steering Wheel',
  category: 'vehicles',
  tier: 'paid',
  tags: ['steering', 'wheel', 'drive', 'turn', 'control'],
  states: ['straight', 'turning'],
  duration: 620,
  parts: {
    rim: { d: circle(12, 12, 9), ...turn },
    hub: { d: circle(12, 12, 2.5), ...turn },
    left: { d: line(3, 12, 9.5, 12), ...turn },
    right: { d: line(14.5, 12, 21, 12), ...turn },
    down: { d: line(12, 14.5, 12, 21), ...turn },
  },
  transitions: {
    'straight>turning': Object.fromEntries(['rim', 'hub', 'left', 'right', 'down'].map((k) => [k, { ease: 'outBack' }])),
    'turning>straight': Object.fromEntries(['rim', 'hub', 'left', 'right', 'down'].map((k) => [k, { ease: 'outBack' }])),
  },
}));
