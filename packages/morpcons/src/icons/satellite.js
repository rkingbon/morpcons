/** @mc-source  Satellite: idle → transmitting — the craft tips toward earth and beams ripple out from its dish side. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, line, polygon } from '../shapes.js';

const C = [12, 11.5];
const U = [Math.SQRT1_2, Math.SQRT1_2]; // along the panels (down-right)
const N = [-Math.SQRT1_2, Math.SQRT1_2]; // toward earth (down-left)

/** Rectangle centred `s` along U from C, `a` long along U and `b` across. */
const box = (s, a, b) => {
  const cx = C[0] + U[0] * s;
  const cy = C[1] + U[1] * s;
  const p = (i, j) => [cx + U[0] * i * a / 2 + N[0] * j * b / 2, cy + U[1] * i * a / 2 + N[1] * j * b / 2];
  return polygon(p(-1, -1), p(1, -1), p(1, 1), p(-1, 1));
};
const strut = (s0, s1) => line(
  C[0] + U[0] * s0, C[1] + U[1] * s0,
  C[0] + U[0] * s1, C[1] + U[1] * s1,
);

const TILT = -10;
const craft = (d) => ({ d, origin: C, transmitting: { rotate: TILT } });
const craftKeys = ['body', 'panelA', 'panelB', 'strutA', 'strutB'];

export default registerMorpCon(defineMorpCon({
  name: 'satellite',
  title: 'Satellite',
  category: 'networks',
  tier: 'paid',
  tags: ['satellite', 'orbit', 'space', 'gps', 'transmit', 'uplink'],
  states: ['idle', 'transmitting'],
  duration: 560,
  parts: {
    body: craft(box(0, 5, 5.5)),
    strutA: craft(strut(-2.5, -5)),
    strutB: craft(strut(2.5, 5)),
    panelA: craft(box(-7.25, 4.5, 7)),
    panelB: craft(box(7.25, 4.5, 7)),
    b1: { d: arc(C[0], C[1], 5.5, 112, 158), origin: C, draw: 0, opacity: 0, transmitting: { draw: 1, opacity: 1 } },
    b2: { d: arc(C[0], C[1], 9, 110, 160), origin: C, draw: 0, opacity: 0, transmitting: { draw: 1, opacity: 1 } },
  },
  loops: {
    // beams ripple outward and the craft drifts very slightly
    transmitting: (t) => {
      const wave = (i) => 0.35 + 0.65 * Math.pow(Math.max(0, Math.cos(2 * Math.PI * (t / 1300 - i * 0.25))), 2);
      const drift = Math.sin(t / 800) * 2;
      const out = { b1: { opacity: wave(0) }, b2: { opacity: wave(1) } };
      for (const k of craftKeys) out[k] = { rotate: drift };
      return out;
    },
  },
  transitions: {
    'idle>transmitting': {
      ...Object.fromEntries(craftKeys.map((k) => [k, { span: 0.6, ease: 'outBack' }])),
      b1: { delay: 0.35, span: 0.4, ease: 'out' },
      b2: { delay: 0.5, span: 0.5, ease: 'out' },
    },
    'transmitting>idle': {
      b2: { span: 0.4 },
      b1: { delay: 0.1, span: 0.4 },
      ...Object.fromEntries(craftKeys.map((k) => [k, { delay: 0.2, span: 0.8, ease: 'inOut' }])),
    },
  },
}));
