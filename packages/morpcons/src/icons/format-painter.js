/** @mc-source  Format Painter: idle ↔ applied — the format-painter roller dips and glides right, painting a bold stroke of the copied style beneath it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const roll = (d) => ({ d, applied: { x: 4, y: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'format-painter',
  title: 'Format Painter',
  category: 'text',
  tier: 'paid',
  tags: ['format painter', 'copy style', 'paint format', 'brush', 'style', 'apply'],
  states: ['idle', 'applied'],
  duration: 700,
  parts: {
    head: roll(rect(3, 3, 11, 4.5, 1.5)),
    arm: roll('M 14 5.25 L 17 5.25 L 17 9.5 L 8.5 9.5 L 8.5 12'),
    handle: roll(rect(7, 12, 3, 5, 1)),
    stroke: { d: line(3.5, 20.5, 20.5, 20.5), draw: 0.0, opacity: 0, applied: { draw: 1, opacity: 1 } },
  },
  timing: {
    head: { ease: 'inOut' }, arm: { ease: 'inOut' }, handle: { ease: 'inOut' },
    stroke: { delay: 0.1, span: 0.9, ease: 'inOut' },
  },
}));
