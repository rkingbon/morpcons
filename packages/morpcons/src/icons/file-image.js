/** @mc-source  Image File: empty ↔ loaded — the low hills rise into peaks and the sun climbs into the page. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'file-image',
  title: 'Image File',
  category: 'documents',
  tier: 'free',
  tags: ['image file', 'photo', 'jpg', 'png', 'picture'],
  states: ['empty', 'loaded'],
  duration: 560,
  parts: {
    page: { d: 'M 14 3 L 7 3 A 2 2 0 0 0 5 5 L 5 19 A 2 2 0 0 0 7 21 L 17 21 A 2 2 0 0 0 19 19 L 19 8 Z' },
    fold: { d: 'M 14 3 L 14 6.5 A 1.5 1.5 0 0 0 15.5 8 L 19 8' },
    hills: {
      d: poly([5, 18], [9.5, 16.5], [12.5, 17.5], [15, 16.8], [19, 18]),
      loaded: { d: poly([5, 18], [9.5, 12.5], [12.5, 15.5], [14.5, 13.5], [19, 18]) },
    },
    sun: { d: circle(10, 9.5, 1.5), origin: [10, 9.5], opacity: 0, y: 3, scale: 0.4, loaded: { opacity: 1, y: 0, scale: 1 } },
  },
  timing: { hills: { span: 0.7, ease: 'outBack' }, sun: { delay: 0.3, span: 0.7, ease: 'outBack' } },
}));
