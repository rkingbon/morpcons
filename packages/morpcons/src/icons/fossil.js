/** @mc-source  Fossil: buried ↔ found — the soil lines brush away from the rock and a spiral shell imprint draws in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, rect } from '../shapes.js';

const soil = (y) => blob([[7, y], [10.5, y - 1], [13.5, y + 1], [17, y]], { closed: false });
const line = (y) => ({ d: soil(y), found: { draw: 0, x: 3 } });

export default registerMorpCon(defineMorpCon({
  name: 'fossil',
  title: 'Fossil',
  category: 'lab',
  tier: 'paid',
  tags: ['fossil', 'ammonite', 'paleontology', 'dig', 'dinosaur'],
  states: ['buried', 'found'],
  duration: 600,
  parts: {
    rock: { d: rect(3, 3, 18, 18, 3) },
    s1: line(8),
    s2: line(12),
    s3: line(16),
    shell: { d: 'M 13 14 A 2 2 0 0 1 13 10 A 4 4 0 0 1 13 18 A 6 6 0 0 1 13 6', draw: 0, found: { draw: 1 } },
  },
  transitions: {
    'buried>found': {
      s1: { span: 0.5, ease: 'in' },
      s2: { delay: 0.1, span: 0.5, ease: 'in' },
      s3: { delay: 0.2, span: 0.5, ease: 'in' },
      shell: { delay: 0.4, span: 0.6, ease: 'out' },
    },
    'found>buried': {
      shell: { span: 0.5, ease: 'in' },
      s1: { delay: 0.4, span: 0.6, ease: 'out' },
      s2: { delay: 0.3, span: 0.6, ease: 'out' },
      s3: { delay: 0.2, span: 0.6, ease: 'out' },
    },
  },
}));
