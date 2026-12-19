/** @mc-source  Widget: idle ↔ added — the plus in the tile spins half a turn and its bar bends into a small chart line. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const flip = (pts) => pts.map(([x, y]) => [24 - x, 24 - y]);

export default registerMorpCon(defineMorpCon({
  name: 'widget',
  title: 'Widget',
  category: 'layout',
  tier: 'paid',
  tags: ['widget', 'add widget', 'tile', 'card', 'home screen', 'block'],
  states: ['idle', 'added'],
  duration: 620,
  parts: {
    tile: { d: rect(3.5, 3.5, 17, 17, 4) },
    bar: {
      d: poly([8, 12], [10.67, 12], [13.33, 12], [16, 12]),
      origin: [12, 12],
      added: { d: poly(...flip([[8, 15.5], [10.67, 12], [13.33, 14], [16, 8.5]])), rotate: 180 },
    },
    stem: { d: line(12, 8, 12, 16), origin: [12, 12], added: { rotate: 180, scale: 0, opacity: 0 } },
  },
  timing: {
    bar: { span: 1, ease: 'inOut' },
    stem: { span: 0.7, ease: 'in' },
  },
}));
