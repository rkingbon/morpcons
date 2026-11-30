/** @mc-source  Bolt → Charged — the bolt fills with a jolt and throws small sparks. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polar, polygon } from '../shapes.js';

const sparks = {};
[-62, -28, 118, 152].forEach((a, i) => {
  const [x1, y1] = polar(12, 12, 7.5, a);
  const [x2, y2] = polar(12, 12, 8.5, a);
  const [x3, y3] = polar(12, 12, 9, a);
  const [x4, y4] = polar(12, 12, 11, a);
  sparks[`s${i}`] = { d: line(x1, y1, x2, y2), opacity: 0, charged: { d: line(x3, y3, x4, y4) } };
});

export default registerMorpCon(defineMorpCon({
  name: 'bolt',
  title: 'Bolt',
  category: 'ecology',
  tier: 'paid',
  tags: ['bolt', 'lightning', 'zap', 'energy', 'power', 'flash', 'charged', 'boost'],
  states: ['idle', 'charged'],
  duration: 520,
  parts: {
    bolt: { d: polygon([13, 2.5], [4, 13.5], [12, 13.5], [11, 21.5], [20, 10.5], [12, 10.5]), charged: { fill: 1 } },
    ...sparks,
  },
  transitions: {
    'idle>charged': {
      bolt: { pop: 0.2, shake: 0.8, ease: 'out' },
      ...Object.fromEntries(Object.keys(sparks).map((k, i) => [k, { delay: 0.12 + (i % 2) * 0.06, span: 0.75, flash: 1, ease: 'out' }])),
    },
    'charged>idle': { bolt: { span: 0.6 } },
  },
}));
