/** @mc-source  Antenna: idle ↔ receiving — waves drift down between the ears and the tips glow. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line, poly } from '../shapes.js';

const wave = (r) => ({ d: arc(12, 11, r, 252, 288), origin: [12, 11], opacity: 0, y: -2, receiving: { opacity: 1, y: 0 } });

export default registerMorpCon(defineMorpCon({
  name: 'antenna',
  title: 'Antenna',
  category: 'networks',
  tier: 'paid',
  tags: ['antenna', 'tv', 'receive', 'reception', 'aerial', 'broadcast'],
  states: ['idle', 'receiving'],
  duration: 560,
  parts: {
    ears: { d: poly([4, 3.5], [12, 11], [20, 3.5]) },
    mast: { d: line(12, 11, 12, 20.5) },
    base: { d: line(7.5, 20.5, 16.5, 20.5) },
    tipL: { d: circle(4, 3.5, 1), fill: 1, origin: [4, 3.5], opacity: 0, scale: 0.4, receiving: { opacity: 1, scale: 1 } },
    tipR: { d: circle(20, 3.5, 1), fill: 1, origin: [20, 3.5], opacity: 0, scale: 0.4, receiving: { opacity: 1, scale: 1 } },
    near: wave(3.5),
    far: wave(7),
  },
  loops: {
    // waves keep arriving: each slides down a little and fades in turn
    receiving: (t) => {
      const ph = (k) => (t / 1400 + k) % 1;
      const w = (p) => ({ y: -2 * (1 - p), opacity: Math.sin(p * Math.PI) * 0.8 + 0.2 });
      return { far: w(ph(0)), near: w(ph(0.5)) };
    },
  },
  transitions: {
    'idle>receiving': {
      far: { span: 0.5, ease: 'out' },
      near: { delay: 0.2, span: 0.5, ease: 'out' },
      tipL: { delay: 0.55, span: 0.45, pop: 0.5 }, tipR: { delay: 0.55, span: 0.45, pop: 0.5 },
    },
    'receiving>idle': { tipL: { span: 0.4 }, tipR: { span: 0.4 }, near: { span: 0.5 }, far: { delay: 0.15, span: 0.5 } },
  },
}));
