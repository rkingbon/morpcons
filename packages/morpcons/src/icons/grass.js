/** @mc-source  Grass: still ↔ swaying — the blades bend over in a wave that runs left to right, then keep rippling. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

// Blades: base x, height, natural lean (negative = left).
const blades = [[5.5, 8, -2.2], [8.8, 13, -1], [12, 16, 0.3], [15.2, 12.5, 1.2], [18.5, 8.5, 2.4]];
const blade = (x, h, lean) =>
  blob([[x, 20], [x + lean * 0.3, 20 - h * 0.55], [x + lean, 20 - h]], { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'grass',
  title: 'Grass',
  category: 'outdoors',
  tier: 'paid',
  tags: ['grass', 'lawn', 'meadow', 'field', 'yard'],
  states: ['still', 'swaying'],
  duration: 620,
  parts: {
    ground: { d: line(4, 20.5, 20, 20.5) },
    ...Object.fromEntries(blades.map(([x, h, l], i) => [`b${i}`, {
      d: blade(x, h, l), origin: [x, 20], swaying: { d: blade(x, h - 0.5, l + 2.2) },
    }])),
  },
  loops: {
    swaying: (t) => {
      const out = {};
      blades.forEach(([x], i) => {
        out[`b${i}`] = { rotate: 4 * Math.sin((t / 1300) * Math.PI * 2 - i * 0.7) };
      });
      return out;
    },
  },
  transitions: {
    'still>swaying': Object.fromEntries(blades.map((_, i) => [`b${i}`, { delay: i * 0.09, span: 0.64, ease: 'outBack' }])),
    'swaying>still': Object.fromEntries(blades.map((_, i) => [`b${i}`, { delay: i * 0.07, span: 0.72, ease: 'spring' }])),
  },
}));
