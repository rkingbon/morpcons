/** @mc-source  Lungs: idle ↔ breathing — both lobes swell out on an inhale, then keep a slow breath cycle. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

// Left lobe, clockwise from the top of its inner edge; `s` swells the outer side.
const lobe = (s, side) => {
  const pts = [
    [9.5, 8.5, 0.6],
    [9.5, 18.5, 0.6],
    [8, 20.5],
    [4.6 - s, 19.5 + s * 0.3],
    [3.5 - s, 15],
    [4.6 - s * 0.8, 9.5 - s * 0.4],
    [7, 5.8 - s * 0.3],
  ];
  return blob(side < 0 ? pts : pts.map(([x, y, k]) => (k == null ? [24 - x, y] : [24 - x, y, k])).reverse());
};

export default registerMorpCon(defineMorpCon({
  name: 'lungs',
  title: 'Lungs',
  category: 'health',
  tier: 'paid',
  tags: ['lungs', 'breathe', 'respiratory', 'air', 'breathing'],
  states: ['idle', 'breathing'],
  duration: 650,
  parts: {
    trachea: { d: line(12, 2.5, 12, 10) },
    bronchi: { d: 'M 9.5 12.5 L 12 10 L 14.5 12.5' },
    left: { d: lobe(0, -1), origin: [9.5, 13], breathing: { d: lobe(1.1, -1) } },
    right: { d: lobe(0, 1), origin: [14.5, 13], breathing: { d: lobe(1.1, 1) } },
  },
  loops: {
    breathing: (t) => {
      const b = 1 + 0.035 * Math.sin((t / 3200) * Math.PI * 2);
      return { left: { scale: b }, right: { scale: b } };
    },
  },
  timing: { left: { ease: 'inOut' }, right: { ease: 'inOut' } },
}));
