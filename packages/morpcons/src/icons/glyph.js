/** @mc-source  Glyph: idle ↔ selected — anchor points pop onto the g's outline and a curve handle extends from the bowl. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const anchor = (x, y) => rect(x - 0.75, y - 0.75, 1.5, 1.5, 0);
const pin = (x, y, delay) => ({ part: { d: anchor(x, y), origin: [x, y], scale: 0, selected: { scale: 1 } }, delay });
const anchors = { p0: pin(6.5, 9.5, 0), p1: pin(15.5, 5, 0.12), p2: pin(12, 20, 0.24) };

export default registerMorpCon(defineMorpCon({
  name: 'glyph',
  title: 'Glyph',
  category: 'type',
  tier: 'paid',
  tags: ['glyph', 'letterform', 'vector', 'font design', 'outline', 'character'],
  states: ['idle', 'selected'],
  duration: 560,
  parts: {
    bowl: { d: circle(11, 9.5, 4.5) },
    tail: { d: 'M 15.5 5 L 15.5 16.5 A 3.5 3.5 0 0 1 8.6 17.9' },
    handleUp: { d: line(6.5, 9.5, 6.5, 4.6), draw: 0, selected: { draw: 1 } },
    knobUp: { d: circle(6.5, 3.4, 0.9), fill: 1, origin: [6.5, 3.4], scale: 0, selected: { scale: 1 } },
    ...Object.fromEntries(Object.entries(anchors).map(([k, v]) => [k, v.part])),
  },
  transitions: {
    'idle>selected': {
      ...Object.fromEntries(Object.entries(anchors).map(([k, v]) => [k, { delay: v.delay, span: 0.5, ease: 'outBack' }])),
      handleUp: { delay: 0.4, span: 0.45, ease: 'out' },
      knobUp: { delay: 0.7, span: 0.3, ease: 'outBack' },
    },
    'selected>idle': {
      knobUp: { span: 0.3 },
      handleUp: { delay: 0.1, span: 0.4 },
      ...Object.fromEntries(Object.entries(anchors).map(([k, v]) => [k, { delay: 0.35 + v.delay, span: 0.4 }])),
    },
  },
}));
