/** @mc-source  Digest: idle ↔ compiled — three scattered lines slide together into one stacked summary card. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const FROM = [[2, 5, 12], [9, 12, 22], [4, 19, 15]];
const TO = [[7, 10.5, 17], [7, 14, 17], [7, 17.5, 13]];

const parts = {
  back: { d: line(6.5, 3, 17.5, 3), opacity: 0, y: 2, compiled: { opacity: 1, y: 0 } },
  card: { d: rect(3, 6, 18, 15, 2), opacity: 0, draw: 0, compiled: { opacity: 1, draw: 1 } },
};
FROM.forEach(([x1, y, x2], i) => {
  const [a, b, c] = TO[i];
  parts[`l${i}`] = { d: line(x1, y, x2, y), compiled: { d: line(a, b, c, b) } };
});

export default registerMorpCon(defineMorpCon({
  name: 'digest',
  title: 'Digest',
  category: 'inbox',
  tier: 'paid',
  tags: ['digest', 'summary', 'daily digest', 'weekly', 'roundup', 'recap'],
  states: ['idle', 'compiled'],
  duration: 640,
  parts,
  timing: {
    l0: { span: 0.6, ease: 'inOut' },
    l1: { delay: 0.06, span: 0.6, ease: 'inOut' },
    l2: { delay: 0.12, span: 0.6, ease: 'inOut' },
    card: { delay: 0.35, span: 0.65, ease: 'out' },
    back: { delay: 0.55, span: 0.45, ease: 'outBack' },
  },
}));
