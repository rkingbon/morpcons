/** @mc-source  Eye Drops: idle ↔ dropping — the dropper bottle squeezes and a drop falls toward the eye. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, rect } from '../shapes.js';

const drop = 'M 12 11.2 C 12 11.2 10.6 12.9 10.6 13.8 A 1.4 1.4 0 0 0 13.4 13.8 C 13.4 12.9 12 11.2 12 11.2 Z';

export default registerMorpCon(defineMorpCon({
  name: 'eye-drops',
  title: 'Eye Drops',
  category: 'health',
  tier: 'paid',
  tags: ['eye', 'drops', 'dropper', 'eye-care', 'contacts'],
  states: ['idle', 'dropping'],
  duration: 560,
  parts: {
    bottle: { d: rect(8, 2, 8, 5.5, 2), dropping: { d: rect(8.8, 2, 6.4, 5.5, 2) } },
    nozzle: { d: 'M 10 7.5 L 11.4 10 L 12.6 10 L 14 7.5' },
    drop: { d: drop, fill: 1, origin: [12, 11], scale: 0.45, y: -0.8, dropping: { scale: 0.9, y: -0.5 } },
    eye: { d: 'M 4.5 19 C 7.5 16.3 16.5 16.3 19.5 19 C 16.5 21.7 7.5 21.7 4.5 19 Z' },
    pupil: { d: circle(12, 19, 1), fill: 1, origin: [12, 19] },
  },
  loops: {
    // the drop keeps falling: slide down and fade, then start again at the tip
    dropping: (t) => {
      const p = (t % 1100) / 1100;
      const fall = p < 0.75 ? p / 0.75 : 0;
      return { drop: { y: -1.5 + 3 * fall * fall, opacity: fall > 0.8 ? 1 - (fall - 0.8) * 5 : 1 } };
    },
  },
  transitions: {
    'idle>dropping': { bottle: { span: 0.4, ease: 'out' }, drop: { delay: 0.2, span: 0.8, ease: 'in' }, pupil: { delay: 0.8, span: 0.2, pop: 0.3 } },
    'dropping>idle': { bottle: { span: 0.5, ease: 'outBack' }, drop: { span: 0.6, ease: 'out' } },
  },
}));
