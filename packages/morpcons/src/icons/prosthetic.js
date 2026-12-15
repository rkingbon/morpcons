/** @mc-source  Prosthetic Limb: idle ↔ moving — the knee bends, the running blade compresses and springs back. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle } from '../shapes.js';

const K = [11, 12.5]; // knee joint
// Tapered socket (thigh cuff).
const socket = blob([[6.5, 3, 0], [15.5, 3, 0], [14, 9.2, 0.4], [8, 9.2, 0.4]]);
const bladeIdle = [[11, 15], [11.2, 18.4], [13.6, 20.6], [19, 20.4]];
const bladeFlex = [[11, 15], [10.4, 17.8], [12.4, 20.2], [17.6, 20.8]];

export default registerMorpCon(defineMorpCon({
  name: 'prosthetic',
  title: 'Prosthetic Limb',
  category: 'inclusive',
  tier: 'paid',
  tags: ['prosthetic', 'amputee', 'limb', 'mobility', 'disability', 'leg'],
  states: ['idle', 'moving'],
  duration: 600,
  parts: {
    socket: { d: socket, origin: K, moving: { rotate: -12, y: -0.6 } },
    knee: { d: circle(K[0], K[1], 1.4), origin: K, moving: { y: -0.6 } },
    blade: { d: blob(bladeIdle, { closed: false }), origin: K, moving: { d: blob(bladeFlex, { closed: false }), rotate: 16, y: -0.6 } },
  },
  transitions: {
    'idle>moving': {
      socket: { ease: 'spring' }, knee: { ease: 'spring' }, blade: { ease: 'spring' },
    },
    'moving>idle': {
      socket: { ease: 'outBack' }, knee: { ease: 'outBack' }, blade: { ease: 'outBack', hop: 0.8 },
    },
  },
  loops: {
    moving: (t) => {
      const s = Math.sin((t / 1000) * Math.PI * 2 * 0.8);
      return { blade: { rotate: s * 4 }, socket: { rotate: -s * 2 } };
    },
  },
}));
