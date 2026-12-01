/** @mc-source  Planet: idle ↔ spinning — the ring tips to a steeper tilt and keeps rocking back and forth around the sphere. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const RX = 10.4;
const RY = 2.8;
// the back half of the ring (over the top) hides behind the sphere, the front half crosses it
const back = `M ${12 - RX} 12 A ${RX} ${RY} 0 0 1 ${12 + RX} 12`;
const front = `M ${12 + RX} 12 A ${RX} ${RY} 0 0 1 ${12 - RX} 12`;
const TILT = { rotate: -18, spinning: { rotate: -28 } };

export default registerMorpCon(defineMorpCon({
  name: 'planet',
  title: 'Planet',
  category: 'lab',
  tier: 'free',
  tags: ['planet', 'saturn', 'space', 'ring', 'astronomy'],
  states: ['idle', 'spinning'],
  duration: 600,
  parts: {
    disc: { role: 'mask', d: circle(12, 12, 6.3), fill: 1, maskWidth: 2 },
    band: { role: 'mask', d: front, maskWidth: 2.2, ...TILT },
    sphere: { d: circle(12, 12, 6.3), mask: 'band' },
    ringBack: { d: back, mask: 'disc', ...TILT },
    ringFront: { d: front, ...TILT },
  },
  loops: {
    spinning: (t) => {
      const r = 6 * Math.sin(t / 420);
      return { band: { rotate: r }, ringBack: { rotate: r }, ringFront: { rotate: r } };
    },
  },
  timing: { band: { ease: 'outBack' }, ringBack: { ease: 'outBack' }, ringFront: { ease: 'outBack' } },
  transitions: {
    'idle>spinning': { sphere: { pop: 0.06, span: 0.5 } },
  },
}));
