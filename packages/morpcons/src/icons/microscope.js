/** @mc-source  Microscope: idle ↔ focusing — the tube lowers toward the slide and a glint flashes at the lens. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect, sparkle } from '../shapes.js';

const DOWN = { y: 1.3 };

export default registerMorpCon(defineMorpCon({
  name: 'microscope',
  title: 'Microscope',
  category: 'lab',
  tier: 'free',
  tags: ['microscope', 'biology', 'lab', 'zoom', 'research'],
  states: ['idle', 'focusing'],
  duration: 520,
  parts: {
    tube: { d: rect(8.5, 2.5, 5, 9, 1.5), focusing: DOWN },
    lens: { d: line(11, 11.5, 11, 14), focusing: DOWN },
    arm: { d: 'M 13.5 7 C 18 7 20 10.5 20 14 C 20 17 18.5 19.5 16.5 21' },
    stage: { d: line(5, 17.5, 19.3, 17.5) },
    base: { d: line(4, 21, 20, 21) },
    glint: { d: sparkle(6.5, 13.5, 2.2, 0.6), origin: [6.5, 13.5], opacity: 0, scale: 0.4, focusing: { opacity: 0, scale: 1 } },
  },
  transitions: {
    'idle>focusing': {
      tube: { span: 0.6, ease: 'outBack' },
      lens: { span: 0.6, ease: 'outBack' },
      glint: { delay: 0.45, span: 0.55, flash: 1, ease: 'out' },
    },
    'focusing>idle': { tube: { span: 0.7 }, lens: { span: 0.7 } },
  },
}));
