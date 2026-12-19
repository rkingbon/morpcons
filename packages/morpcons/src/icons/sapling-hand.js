/** @mc-source  Plant Care: empty ↔ holding — the cupped hand lifts and a small sapling grows up from the palm. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

const leaf = (x, y, dx, dy) => {
  const nx = -dy * 0.3, ny = dx * 0.3;
  return blob([[x, y, 0], [x + dx / 2 + nx, y + dy / 2 + ny], [x + dx, y + dy, 0], [x + dx / 2 - nx, y + dy / 2 - ny]]);
};
const ROOT = [12, 16.5];
const grow = { origin: ROOT, opacity: 0, scale: 0.2, holding: { opacity: 1, scale: 1, y: -1 } };

export default registerMorpCon(defineMorpCon({
  name: 'sapling-hand',
  title: 'Plant Care',
  category: 'ecology',
  tier: 'paid',
  tags: ['sapling', 'hand', 'care', 'plant', 'protect'],
  states: ['empty', 'holding'],
  duration: 760,
  parts: {
    palm: { d: 'M 2.5 13 C 3.5 18 7 20 11 20 L 15 20 C 18 20 20.5 18.5 21.5 16 L 17 16', holding: { y: -1 } },
    stem: { d: line(12, 16.5, 12, 8), ...grow },
    l1: { d: leaf(12, 11.5, -4.5, -3), ...grow },
    l2: { d: leaf(12, 9.5, 4.2, -3.6), ...grow },
  },
  transitions: {
    'empty>holding': {
      stem: { delay: 0.25, span: 0.6, ease: 'outBack' },
      l1: { delay: 0.4, span: 0.6, ease: 'outBack' },
      l2: { delay: 0.5, span: 0.5, ease: 'outBack' },
    },
    'holding>empty': {
      l2: { span: 0.4 }, l1: { span: 0.4 }, stem: { delay: 0.1, span: 0.5 },
    },
  },
}));
