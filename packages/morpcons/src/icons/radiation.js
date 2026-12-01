/** @mc-source  Radiation: off ↔ warning — the trefoil blades spin a third of a turn, fill in, and the core pulses. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, polar } from '../shapes.js';

const R1 = 4;
const R2 = 9.6;
const f = (n) => Math.round(n * 1000) / 1000;
const blade = (mid) => {
  const [a, b] = [mid - 30, mid + 30];
  const p = (r, d) => polar(12, 12, r, d).map(f).join(' ');
  return {
    d: `M ${p(R1, a)} L ${p(R2, a)} A ${R2} ${R2} 0 0 1 ${p(R2, b)} L ${p(R1, b)} A ${R1} ${R1} 0 0 0 ${p(R1, a)} Z`,
    warning: { rotate: 120, fill: 1 },
  };
};

export default registerMorpCon(defineMorpCon({
  name: 'radiation',
  title: 'Radiation',
  category: 'lab',
  tier: 'paid',
  tags: ['radiation', 'radioactive', 'hazard', 'nuclear', 'warning'],
  states: ['off', 'warning'],
  duration: 650,
  parts: {
    core: { d: circle(12, 12, 1), fill: 1 },
    b0: blade(-150),
    b1: blade(-30),
    b2: blade(90),
  },
  loops: {
    warning: (t) => ({ core: { scale: 1 + 0.35 * Math.max(0, Math.sin(t / 180)) } }),
  },
  timing: {
    b0: { ease: 'outBack' },
    b1: { ease: 'outBack' },
    b2: { ease: 'outBack' },
  },
  transitions: {
    'off>warning': { core: { pop: 0.6, delay: 0.5, span: 0.5 } },
  },
}));
