/** @mc-source  Image: empty ↔ loaded — over a faint placeholder, the mountain draws in and the sun pops up. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly, rect } from '../shapes.js';

const ridge = poly([21, 15], [16, 10], [5, 21]);
const sun = circle(8.5, 8.5, 1.8);

export default registerMorpCon(defineMorpCon({
  name: 'image',
  title: 'Image',
  category: 'camera',
  tier: 'paid',
  tags: ['image', 'picture', 'photo', 'gallery', 'media', 'loaded', 'empty', 'placeholder'],
  states: ['empty', 'loaded'],
  duration: 560,
  parts: {
    frame: { d: rect(3, 3, 18, 18, 2) },
    hintRidge: { d: ridge, opacity: 0.3, loaded: { opacity: 0 } },
    hintSun: { d: sun, opacity: 0.3, loaded: { opacity: 0 } },
    ridge: { d: ridge, draw: 0, loaded: { draw: 1 } },
    sun: { d: sun, origin: [8.5, 8.5], scale: 0, opacity: 0, loaded: { scale: 1, opacity: 1 } },
  },
  transitions: {
    'empty>loaded': {
      ridge: { span: 0.65, ease: 'out' },
      hintRidge: { delay: 0.5, span: 0.5 },
      hintSun: { delay: 0.4, span: 0.4 },
      sun: { delay: 0.45, span: 0.55, ease: 'outBack' },
      frame: { pop: 0.04 },
    },
    'loaded>empty': {
      sun: { span: 0.4 },
      ridge: { span: 0.6, ease: 'in' },
      hintRidge: { delay: 0.3, span: 0.7 },
      hintSun: { delay: 0.2, span: 0.6 },
    },
  },
}));
