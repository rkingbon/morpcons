/** @mc-source  Orbit: idle ↔ orbiting — a small moon travels the tilted elliptical path around the planet. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const RX = 9.5;
const RY = 6.2;
const TILT = -25;
const PHASE = 35; // moon's resting spot on the path, degrees
const path = `M ${12 - RX} 12 A ${RX} ${RY} 0 0 1 ${12 + RX} 12 A ${RX} ${RY} 0 0 1 ${12 - RX} 12`;

const at = (deg) => {
  const th = (deg * Math.PI) / 180;
  const a = (TILT * Math.PI) / 180;
  const x = RX * Math.cos(th);
  const y = RY * Math.sin(th);
  return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
};
const [mx, my] = at(PHASE);

export default registerMorpCon(defineMorpCon({
  name: 'orbit',
  title: 'Orbit',
  category: 'lab',
  tier: 'free',
  tags: ['orbit', 'planet', 'space', 'gravity', 'astronomy'],
  states: ['idle', 'orbiting'],
  duration: 520,
  parts: {
    path: { d: path, rotate: TILT },
    planet: { d: circle(12, 12, 2.6) },
    moon: { d: circle(12, 12, 1.2), fill: 1, x: mx, y: my },
  },
  loops: {
    orbiting: (t) => {
      const [x, y] = at(PHASE + t * 0.22);
      return { moon: { x: x - mx, y: y - my } };
    },
  },
  transitions: {
    'idle>orbiting': { planet: { pop: 0.2, span: 0.5 }, moon: { pop: 0.4, span: 0.6 } },
  },
}));
