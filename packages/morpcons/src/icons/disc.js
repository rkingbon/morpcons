/** @mc-source  Disc: idle ↔ spinning — the disc turns half a revolution, its glint sweeps round and a second glint appears opposite. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'disc',
  title: 'Disc',
  category: 'hardware',
  tier: 'paid',
  tags: ['disc', 'cd', 'dvd', 'optical', 'blu-ray', 'media'],
  states: ['idle', 'spinning'],
  duration: 600,
  parts: {
    rim: { d: circle(12, 12, 9) },
    hole: { d: circle(12, 12, 2.5) },
    glintA: { d: arc(12, 12, 6, 195, 245), spinning: { rotate: 180, d: arc(12, 12, 6, 185, 255) } },
    glintB: { d: arc(12, 12, 6, 195, 245), opacity: 0, draw: 0, spinning: { rotate: 360, opacity: 1, draw: 1, d: arc(12, 12, 6, 185, 255) } },
  },
  transitions: {
    'idle>spinning': {
      glintA: { span: 1, ease: 'inOut' },
      glintB: { span: 1, ease: 'inOut' },
    },
    'spinning>idle': {
      glintA: { span: 1, ease: 'out' },
      glintB: { span: 0.6, ease: 'out' },
    },
  },
  loops: {
    spinning: (t) => ({ glintA: { rotate: t * 0.3 }, glintB: { rotate: t * 0.3 } }),
  },
}));
