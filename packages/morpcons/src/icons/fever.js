/** @mc-source  Fever: normal ↔ fever — the mercury climbs the clinical thermometer and heat lines wave up beside it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line } from '../shapes.js';

// tube radius 2.5 (x 5.5–10.5), bulb center (8, 17) r 4.5
const tube = 'M 10.5 13.26 L 10.5 4.5 A 2.5 2.5 0 0 0 5.5 4.5 L 5.5 13.26 A 4.5 4.5 0 1 0 10.5 13.26 Z';
const wave = (x, y0, y1) => {
  const h = (y0 - y1) / 4;
  return blob([[x, y0], [x - 1.2, y0 - h], [x, y0 - 2 * h], [x + 1.2, y0 - 3 * h], [x, y1]], { closed: false });
};

export default registerMorpCon(defineMorpCon({
  name: 'fever',
  title: 'Fever',
  category: 'health',
  tier: 'paid',
  tags: ['fever', 'temperature', 'sick', 'thermometer', 'flu'],
  states: ['normal', 'fever'],
  duration: 600,
  parts: {
    tube: { d: tube },
    bulb: { d: circle(8, 17, 1.6), fill: 1, origin: [8, 17] },
    level: { d: line(8, 17, 8, 13.5), fever: { d: line(8, 17, 8, 5) } },
    h1: { d: wave(15, 17, 8), draw: 0, fever: { draw: 1 } },
    h2: { d: wave(19.5, 15.5, 6.5), draw: 0, fever: { draw: 1 } },
  },
  loops: {
    fever: (t) => {
      const a = Math.sin((t / 900) * Math.PI * 2);
      const b = Math.sin((t / 900 - 0.3) * Math.PI * 2);
      return { h1: { y: -0.8 * a, opacity: 0.8 + 0.2 * a }, h2: { y: -0.8 * b, opacity: 0.8 + 0.2 * b } };
    },
  },
  timing: { level: { ease: 'outBack' } },
  transitions: {
    'normal>fever': {
      bulb: { span: 0.4, pop: 0.3 },
      level: { delay: 0.1, span: 0.75 },
      h1: { delay: 0.45, span: 0.5, ease: 'out' },
      h2: { delay: 0.55, span: 0.45, ease: 'out' },
    },
    'fever>normal': { h1: { span: 0.4 }, h2: { span: 0.4 }, level: { delay: 0.2, span: 0.8, ease: 'inOut' } },
  },
}));
