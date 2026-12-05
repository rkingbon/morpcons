/** @mc-source  Blender: idle ↔ blending — the flat liquid line inside the jar twists down into a vortex while the jar jitters on its base. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, rect } from '../shapes.js';

const J = { origin: [12, 14] };

export default registerMorpCon(defineMorpCon({
  name: 'blender',
  title: 'Blender',
  category: 'household',
  tier: 'paid',
  tags: ['blender', 'smoothie', 'mix', 'kitchen', 'appliance'],
  states: ['idle', 'blending'],
  duration: 560,
  parts: {
    jar: { d: 'M 6 3 L 18 3 L 16 14 L 8 14 Z', ...J },
    liquid: {
      d: 'M 8.4 8.5 C 9.6 8.5 10.8 8.5 12 8.5 C 13.2 8.5 14.4 8.5 15.6 8.5',
      ...J,
      blending: { d: 'M 8.2 7.5 C 10.6 7.5 11.4 10 12 11.5 C 12.6 10 13.4 7.5 15.8 7.5' },
    },
    base: { d: rect(6.5, 14, 11, 7, 2) },
    button: { d: circle(12, 17.5, 0.6), origin: [12, 17.5], fill: 1, opacity: 0.3, blending: { opacity: 1 } },
  },
  loops: {
    blending: (t) => {
      const j = 0.35 * Math.sin(t / 28) * Math.cos(t / 47);
      return { jar: { x: j, rotate: j * 2 }, liquid: { x: j, rotate: j * 2 } };
    },
  },
  transitions: {
    'idle>blending': { button: { span: 0.3, pop: 0.6 }, liquid: { delay: 0.15, span: 0.85, ease: 'outBack' }, jar: { span: 1, shake: 0.6 } },
    'blending>idle': { liquid: { span: 0.7, ease: 'spring' }, button: { delay: 0.4, span: 0.6 } },
  },
}));
