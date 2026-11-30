/** @mc-source  Pipette idle → picked — the barrel fills with the sampled colour and a drop pops out. */
import { defineMorpCon, registerMorpCon } from '../core.js';

const bulb =
  'M 18 9 L 18.4 9.4 A 2.121 2.121 0 1 1 15.4 12.4 L 11.6 8.6 A 2.121 2.121 0 1 1 14.6 5.6 L 15 6 L 18.4 2.6 A 2.121 2.121 0 1 1 21.4 5.6 Z';
const barrel = 'M 12 9 L 4.5 16.5 A 2 2 0 0 0 4 17.8 L 4 20 L 6.2 20 A 2 2 0 0 0 7.5 19.5 L 15 12';
const drop = 'M 18.5 14.5 C 18.5 14.5 16.5 16.8 16.5 18.5 A 2 2 0 0 0 20.5 18.5 C 20.5 16.8 18.5 14.5 18.5 14.5 Z';

export default registerMorpCon(defineMorpCon({
  name: 'pipette',
  title: 'Color Picker',
  category: 'creative',
  tier: 'paid',
  tags: ['pipette', 'eyedropper', 'color picker', 'pick color', 'sample', 'dropper', 'picked', 'swatch'],
  states: ['idle', 'picked'],
  duration: 520,
  parts: {
    bulb: { d: bulb, origin: [18, 6] },
    barrel: { d: barrel, origin: [9.5, 14.5], picked: { fill: 1 } },
    drop: { d: drop, origin: [18.5, 20.5], scale: 0, opacity: 0, picked: { scale: 1, opacity: 1, fill: 1 } },
  },
  transitions: {
    'idle>picked': {
      bulb: { pop: -0.12, span: 0.5 },
      barrel: { delay: 0.15, span: 0.6, ease: 'out' },
      drop: { delay: 0.45, span: 0.55, ease: 'outBack' },
    },
    'picked>idle': { drop: { span: 0.4 }, barrel: { delay: 0.2, span: 0.8 } },
  },
}));
