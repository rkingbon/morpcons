/** @mc-source  Fit to Screen: fitted ↔ actual — the four corner brackets glide from hugging the picture out to the frame's edge. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly, rect } from '../shapes.js';

const corners = (a, b, c, d, L) => [
  poly([a, b + L], [a, b], [a + L, b]),
  poly([c - L, b], [c, b], [c, b + L]),
  poly([c, d - L], [c, d], [c - L, d]),
  poly([a + L, d], [a, d], [a, d - L]),
].join(' ');

export default registerMorpCon(defineMorpCon({
  name: 'fit-screen',
  title: 'Fit to Screen',
  category: 'layout',
  tier: 'paid',
  tags: ['fit', 'fit to screen', 'zoom to fit', 'frame', 'actual size', 'view'],
  states: ['fitted', 'actual'],
  duration: 500,
  parts: {
    picture: { d: rect(8, 8.5, 8, 7, 1.5) },
    corners: { d: corners(4.5, 5, 19.5, 19, 3), actual: { d: corners(3, 3, 21, 21, 4) } },
  },
  timing: { corners: { ease: 'outBack' } },
}));
