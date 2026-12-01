/** @mc-source  Cabin: cold ↔ warm — a curl of smoke rises from the chimney and the small window lights. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'cabin',
  title: 'Cabin',
  category: 'architecture',
  tier: 'paid',
  tags: ['cabin', 'hut', 'lodge', 'cottage', 'woods'],
  states: ['cold', 'warm'],
  duration: 620,
  parts: {
    roof: { d: 'M 2.5 14 L 12 7.5 L 21.5 14' },
    walls: { d: 'M 4.5 12.6 L 4.5 21 L 19.5 21 L 19.5 12.6' },
    chimney: { d: 'M 15.5 9.9 L 15.5 6.5 L 18 6.5 L 18 11.6' },
    window: { d: rect(6.5, 15, 4, 3.5, 0.6), origin: [8.5, 16.75], warm: { fill: 1 } },
    door: { d: 'M 13 21 L 13 16 L 16.5 16 L 16.5 21' },
    smoke: { d: 'M 16.75 4.6 C 15.6 3.8 17.9 3.3 17.4 2.2', origin: [16.75, 4.6], draw: 0, opacity: 0, warm: { draw: 1, opacity: 1 } },
  },
  loops: {
    warm: (t) => {
      const s = Math.sin(t / 380);
      return { smoke: { x: 0.35 * s, rotate: 6 * s, opacity: 0.8 + 0.2 * Math.cos(t / 380) } };
    },
  },
  transitions: {
    'cold>warm': {
      window: { span: 0.45, pop: 0.15, ease: 'out' },
      smoke: { delay: 0.3, span: 0.7, ease: 'out' },
    },
    'warm>cold': {
      smoke: { span: 0.5 },
      window: { delay: 0.3, span: 0.7 },
    },
  },
}));
