/** @mc-source  Mood: neutral → happy → sad — the mouth bends into a smile or a frown and the eyes follow. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const mouth = (y0, yc) => `M 8 ${y0} C 9.5 ${yc} 14.5 ${yc} 16 ${y0}`;

export default registerMorpCon(defineMorpCon({
  name: 'smile',
  title: 'Mood',
  category: 'communication',
  tier: 'free',
  tags: ['smile', 'emoji', 'face', 'mood', 'happy', 'sad', 'neutral', 'reaction', 'feedback'],
  states: ['neutral', 'happy', 'sad'],
  duration: 480,
  parts: {
    face: { d: circle(12, 12, 9) },
    eyeL: { d: circle(9, 9.5, 0.6), fill: 1, sad: { y: 0.8 }, happy: { y: -0.3 } },
    eyeR: { d: circle(15, 9.5, 0.6), fill: 1, sad: { y: 0.8 }, happy: { y: -0.3 } },
    mouth: {
      d: mouth(15, 15),
      happy: { d: mouth(14, 17.2) },
      sad: { d: mouth(16.5, 13.8) },
    },
  },
  timing: { mouth: { ease: 'outBack' } },
  transitions: {
    'neutral>happy': { face: { pop: 0.08 }, eyeL: { hop: 0.8 }, eyeR: { hop: 0.8 } },
    'sad>neutral': { mouth: { ease: 'inOut' } },
  },
}));
