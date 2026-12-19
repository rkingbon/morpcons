/** @mc-source  Wind Turbine: still ↔ spinning — the three slim blades turn around the hub on the tall mast and keep spinning. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar } from '../shapes.js';

const HUB = [12, 9];
const f = (p) => `${+p[0].toFixed(2)} ${+p[1].toFixed(2)}`;
const blade = (a) => {
  const b = polar(HUB[0], HUB[1], 1.7, a), tip = polar(HUB[0], HUB[1], 7, a), c = polar(HUB[0], HUB[1], 4.4, a + 15);
  return { d: `M ${f(b)} L ${f(tip)} Q ${f(c)} ${f(b)} Z`, origin: HUB, spinning: { rotate: 120 } };
};

export default registerMorpCon(defineMorpCon({
  name: 'wind-turbine',
  title: 'Wind Turbine',
  category: 'ecology',
  tier: 'free',
  tags: ['wind', 'turbine', 'renewable', 'energy', 'power'],
  states: ['still', 'spinning'],
  duration: 700,
  parts: {
    mast: { d: line(12, 10.7, 12, 21) },
    ground: { d: line(8, 21, 16, 21) },
    b0: blade(-75),
    b1: blade(45),
    b2: blade(165),
    hub: { d: circle(HUB[0], HUB[1], 0.9), fill: 1 },
  },
  timing: { b0: { ease: 'in' }, b1: { ease: 'in' }, b2: { ease: 'in' } },
  transitions: { 'spinning>still': { b0: { ease: 'out' }, b1: { ease: 'out' }, b2: { ease: 'out' } } },
  loops: {
    spinning: (t) => {
      const r = t * 0.36;
      return { b0: { rotate: r }, b1: { rotate: r }, b2: { rotate: r } };
    },
  },
}));
