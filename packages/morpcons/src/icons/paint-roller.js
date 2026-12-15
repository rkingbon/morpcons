/** @mc-source  Paint Roller: idle ↔ rolling — the roller slides right, its seam rolling round, and leaves a painted stripe behind. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const move = (d) => ({ d, rolling: { x: 4 } });

export default registerMorpCon(defineMorpCon({
  name: 'paint-roller',
  title: 'Paint Roller',
  category: 'creative',
  tier: 'paid',
  tags: ['paint', 'roller', 'wall', 'decorate'],
  states: ['idle', 'rolling'],
  duration: 640,
  parts: {
    head: move(rect(2, 3, 11, 5, 1.5)),
    seam: { d: line(10, 3, 10, 8), rolling: { d: line(5, 3, 5, 8), x: 4 } },
    arm: move('M 13 5.5 L 16.5 5.5 L 16.5 10 L 8 10 L 8 13'),
    handle: move(rect(6.5, 13, 3, 8, 1)),
    stripe: { d: 'M 2 3 L 5.5 3 M 2 8 L 5.5 8', draw: 0, rolling: { draw: 1 } },
  },
  timing: {
    head: { ease: 'inOut' },
    seam: { ease: 'inOut' },
    arm: { ease: 'inOut' },
    handle: { ease: 'inOut' },
    stripe: { delay: 0.25, span: 0.75, ease: 'inOut' },
  },
}));
