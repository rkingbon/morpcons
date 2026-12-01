/** @mc-source  Atom: idle ↔ spinning — electrons appear and ride the three orbits while the orbits slowly turn. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const RX = 10;
const RY = 4;
const ellipse = `M ${12 - RX} 12 A ${RX} ${RY} 0 0 1 ${12 + RX} 12 A ${RX} ${RY} 0 0 1 ${12 - RX} 12`;
const TILT = [0, 60, 120];
const PHASE = [200, 320, 80];
const SPIN = 0.02; // orbit turn, deg per ms
const RUN = 0.0042; // electron travel, rad per ms

// point on orbit i at angle th (rad), with the orbit turned by extra degrees
const at = (i, th, extra = 0) => {
  const a = ((TILT[i] + extra) * Math.PI) / 180;
  const x = RX * Math.cos(th);
  const y = RY * Math.sin(th);
  return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
};

const orbit = (i) => ({ d: ellipse, rotate: TILT[i] });
const electron = (i) => {
  const [x, y] = at(i, (PHASE[i] * Math.PI) / 180);
  return { d: circle(12, 12, 1), fill: 1, x, y, scale: 0, spinning: { x, y, scale: 1 } };
};

export default registerMorpCon(defineMorpCon({
  name: 'atom',
  title: 'Atom',
  category: 'lab',
  tier: 'free',
  tags: ['atom', 'physics', 'nuclear', 'science', 'electron'],
  states: ['idle', 'spinning'],
  duration: 560,
  parts: {
    o0: orbit(0),
    o1: orbit(1),
    o2: orbit(2),
    nucleus: { d: circle(12, 12, 1), fill: 1 },
    e0: electron(0),
    e1: electron(1),
    e2: electron(2),
  },
  loops: {
    spinning: (t) => {
      const turn = t * SPIN;
      const out = { o0: { rotate: turn }, o1: { rotate: turn }, o2: { rotate: turn } };
      for (let i = 0; i < 3; i++) {
        const th0 = (PHASE[i] * Math.PI) / 180;
        const [bx, by] = at(i, th0);
        const [x, y] = at(i, th0 + t * RUN * (i === 1 ? -1 : 1), turn);
        out[`e${i}`] = { x: x - bx, y: y - by };
      }
      return out;
    },
  },
  transitions: {
    'idle>spinning': {
      nucleus: { pop: 0.35, span: 0.5 },
      e0: { delay: 0.2, span: 0.6, ease: 'outBack' },
      e1: { delay: 0.3, span: 0.6, ease: 'outBack' },
      e2: { delay: 0.4, span: 0.6, ease: 'outBack' },
    },
    'spinning>idle': { e0: { span: 0.6 }, e1: { span: 0.6 }, e2: { span: 0.6 } },
  },
}));
