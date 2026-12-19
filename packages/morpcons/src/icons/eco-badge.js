/** @mc-source  Eco Certified: idle ↔ certified — the rosette badge spins a notch and the leaf inside stamps solid, its vein cut through. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line, polar } from '../shapes.js';

const ROSETTE = blob(Array.from({ length: 16 }, (_, i) => polar(12, 12, i % 2 ? 8.2 : 9.8, -90 + i * 22.5)));
const LEAF = 'M 8 16 C 7.4 11.4 10.2 8.2 16 7.8 C 15.8 13.2 12.8 16.6 8 16 Z';

export default registerMorpCon(defineMorpCon({
  name: 'eco-badge',
  title: 'Eco Certified',
  category: 'ecology',
  tier: 'paid',
  tags: ['eco', 'certified', 'badge', 'green', 'label'],
  states: ['idle', 'certified'],
  duration: 680,
  parts: {
    badge: { d: ROSETTE, origin: [12, 12], certified: { rotate: 45 } },
    vein: { role: 'mask', d: line(8, 16, 13, 11), maskWidth: 1.8, draw: 0, certified: { draw: 1 } },
    leaf: { d: LEAF, mask: 'vein', origin: [12, 12], certified: { fill: 1 } },
  },
  timing: {
    badge: { span: 0.7, ease: 'outBack' },
    leaf: { delay: 0.3, span: 0.5, pop: 0.18 },
    vein: { delay: 0.45, span: 0.55, ease: 'out' },
  },
}));
