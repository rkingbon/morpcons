/** @mc-source  Photo Frame: empty ↔ framed — a picture draws into the hanging frame and the crooked frame swings level. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly, rect } from '../shapes.js';

const NAIL = [12, 3];
const hang = { origin: NAIL, rotate: -9, framed: { rotate: 0 } };

export default registerMorpCon(defineMorpCon({
  name: 'photo-frame',
  title: 'Photo Frame',
  category: 'camera',
  tier: 'paid',
  tags: ['photo', 'frame', 'picture', 'wall'],
  states: ['empty', 'framed'],
  duration: 700,
  parts: {
    nail: { d: circle(12, 3, 0.4), fill: 1 },
    wire: { d: poly([6, 8.5], [12, 3], [18, 8.5]), ...hang },
    frame: { d: rect(3, 8, 18, 14, 1.5), ...hang },
    mat: { d: rect(6.5, 11.5, 11, 7, 0.5), ...hang },
    pic: { d: poly([6.5, 18.5], [10.5, 14], [13.5, 17], [15, 15.5], [17.5, 18]), draw: 0, ...hang, framed: { rotate: 0, draw: 1 } },
  },
  timing: { pic: { span: 0.55, ease: 'out' } },
  transitions: {
    'empty>framed': { wire: { delay: 0.35, span: 0.65, ease: 'spring' }, frame: { delay: 0.35, span: 0.65, ease: 'spring' }, mat: { delay: 0.35, span: 0.65, ease: 'spring' }, pic: { delay: 0, span: 1, ease: 'spring' } },
  },
}));
