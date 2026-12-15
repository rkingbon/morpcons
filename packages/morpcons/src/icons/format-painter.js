/** @mc-source  Format Painter: idle ↔ applied — an paint roller rolls along the text line and the line thickens into the copied style behind it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, polygon, rect } from '../shapes.js';

const roll = { x: 0, applied: { x: 8 } };
const coat = (x) => polygon([3, 17.8], [x, 17.8], [x, 20.2], [3, 20.2]);

export default registerMorpCon(defineMorpCon({
  name: 'format-painter',
  title: 'Format Painter',
  category: 'text',
  tier: 'paid',
  tags: ['format painter', 'copy style', 'paint format', 'brush', 'style', 'apply'],
  states: ['idle', 'applied'],
  duration: 700,
  parts: {
    text: { d: line(3, 19, 21, 19) },
    coat: { d: coat(3.2), fill: 1, applied: { d: coat(20) } },
    drum: { d: rect(4, 11.5, 8, 4.5, 2.25), ...roll },
    arm: { d: poly([8, 11.5], [8, 9], [6.5, 7]), ...roll },
    grip: { d: line(6.5, 7, 4.2, 3), ...roll },
  },
  timing: {
    drum: { ease: 'inOut' }, arm: { ease: 'inOut' }, grip: { ease: 'inOut' },
    coat: { delay: 0.12, span: 0.88, ease: 'inOut' },
  },
}));
