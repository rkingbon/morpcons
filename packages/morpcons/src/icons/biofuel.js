/** @mc-source  Biofuel: empty ↔ full — the fuel drop fills up and a small plant sprouts from its tip. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

const leaf = (x, y, dx, dy) => {
  const nx = -dy * 0.3, ny = dx * 0.3;
  return blob([[x, y, 0], [x + dx / 2 + nx, y + dy / 2 + ny], [x + dx, y + dy, 0], [x + dx / 2 - nx, y + dy / 2 - ny]]);
};
const DROP = 'M 12 8.5 C 12 8.5 6.5 13.5 6.5 16.5 C 6.5 19.5 9 21.5 12 21.5 C 15 21.5 17.5 19.5 17.5 16.5 C 17.5 13.5 12 8.5 12 8.5 Z';
const LEVEL = (y, hw) => `M ${12 - hw} ${y} Q 12 ${y + 1.2} ${12 + hw} ${y}`;
const T = [12, 8.5];
const grow = { origin: T, opacity: 0, scale: 0.2, full: { opacity: 1, scale: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'biofuel',
  title: 'Biofuel',
  category: 'ecology',
  tier: 'paid',
  tags: ['biofuel', 'biodiesel', 'ethanol', 'fuel', 'plant'],
  states: ['empty', 'full'],
  duration: 800,
  parts: {
    drop: { d: DROP, fill: 0, full: { fill: 0.3 } },
    level: { d: LEVEL(19, 3.5), full: { d: LEVEL(13.5, 3.2) } },
    stem: { d: line(12, 8.5, 12, 4.5), ...grow },
    l1: { d: leaf(12, 6, 3.8, -3), ...grow },
    l2: { d: leaf(12, 7, -3.4, -2.2), ...grow },
  },
  transitions: {
    'empty>full': {
      level: { span: 0.7, ease: 'inOut' }, drop: { span: 0.7 },
      stem: { delay: 0.5, span: 0.5, ease: 'outBack' }, l1: { delay: 0.6, span: 0.4, ease: 'outBack' }, l2: { delay: 0.6, span: 0.4, ease: 'outBack' },
    },
    'full>empty': { l1: { span: 0.3 }, l2: { span: 0.3 }, stem: { span: 0.35 }, level: { delay: 0.25, span: 0.75 }, drop: { delay: 0.25, span: 0.75 } },
  },
}));
