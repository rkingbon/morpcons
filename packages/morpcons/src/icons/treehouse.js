/** @mc-source  Treehouse: idle ↔ occupied — the rope ladder drops from the platform and the little window lights. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

// Three-lobed leafy crown; the hut and its deck sit in front, cut out of the crown by a filled mask.
const canopy = 'M 6.5 13 A 3 3 0 0 1 4.5 7.5 A 4.2 4.2 0 0 1 12 3.5 A 4.2 4.2 0 0 1 19.5 7.5 A 3 3 0 0 1 17.5 13';
const HUT = 'M 8.5 11 L 12 8 L 15.5 11 L 15.5 15 L 8.5 15 Z';
const ladder = (b) => {
  const r1 = 15 + (b - 15) * 0.45;
  const r2 = 15 + (b - 15) * 0.85;
  return `M 15.5 15 L 15.5 ${b} M 18 15 L 18 ${b} M 15.5 ${r1} L 18 ${r1} M 15.5 ${r2} L 18 ${r2}`;
};

export default registerMorpCon(defineMorpCon({
  name: 'treehouse',
  title: 'Treehouse',
  category: 'architecture',
  tier: 'paid',
  tags: ['treehouse', 'kids', 'tree', 'hideout', 'play'],
  states: ['idle', 'occupied'],
  duration: 620,
  parts: {
    cut: { role: 'mask', d: HUT + ' M 6.5 15 L 18.5 15', fill: 1, maskWidth: 2.5 },
    canopy: { d: canopy, mask: 'cut' },
    trunk: { d: 'M 10.5 21 L 11 15 M 13.5 21 L 13 15' },
    deck: { d: line(6.5, 15, 18.5, 15) },
    hut: { d: HUT },
    window: { d: rect(11.1, 11.5, 1.8, 1.8, 0.3), occupied: { fill: 1 } },
    ladder: { d: ladder(15), opacity: 0, occupied: { d: ladder(21), opacity: 1 } },
  },
  transitions: {
    'idle>occupied': {
      ladder: { span: 0.65, ease: 'outBack' },
      window: { delay: 0.5, span: 0.5, pop: 0.3 },
    },
    'occupied>idle': {
      window: { span: 0.4 },
      ladder: { delay: 0.2, span: 0.6, ease: 'in' },
    },
  },
}));
