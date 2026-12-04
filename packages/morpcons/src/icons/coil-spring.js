/** @mc-source  Spring: compressed ↔ extended — the plates move apart and the coil stretches out tall. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const coil = (y0, y1) => {
  const s = (y1 - y0) / 5;
  return poly([12, y0], [17.5, y0 + s], [6.5, y0 + 2 * s], [17.5, y0 + 3 * s], [6.5, y0 + 4 * s], [12, y1]);
};

export default registerMorpCon(defineMorpCon({
  name: 'coil-spring',
  title: 'Spring',
  category: 'lab',
  tier: 'paid',
  tags: ['spring', 'coil', 'elastic', 'physics', 'tension'],
  states: ['compressed', 'extended'],
  duration: 560,
  parts: {
    top: { d: line(6, 6.5, 18, 6.5), extended: { d: line(6, 3, 18, 3) } },
    bottom: { d: line(6, 17.5, 18, 17.5), extended: { d: line(6, 21, 18, 21) } },
    coil: { d: coil(6.5, 17.5), extended: { d: coil(3, 21) } },
  },
  transitions: {
    'compressed>extended': {
      top: { span: 0.85, ease: 'outBack' },
      bottom: { span: 0.85, ease: 'outBack' },
      coil: { span: 0.85, ease: 'outBack' },
    },
    'extended>compressed': { top: { span: 0.8 }, bottom: { span: 0.8 }, coil: { span: 0.8 } },
  },
}));
