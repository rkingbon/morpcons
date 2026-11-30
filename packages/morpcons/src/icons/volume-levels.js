/** @mc-source  Volume levels: muted → low → high — the two strokes of the X bend into sound waves. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { polar, polygon } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
// Arc-shaped template; with a huge radius it reads as a straight stroke.
const bend = (x0, y0, xm, ym, x1, y1, r) =>
  `M ${f(x0)} ${f(y0)} A ${r} ${r} 0 0 1 ${f(xm)} ${f(ym)} A ${r} ${r} 0 0 1 ${f(x1)} ${f(y1)}`;
const wave = (r, a) => {
  const [x0, y0] = polar(11.5, 12, r, -a);
  const [xm, ym] = polar(11.5, 12, r, 0);
  const [x1, y1] = polar(11.5, 12, r, a);
  return bend(x0, y0, xm, ym, x1, y1, r);
};

export default registerMorpCon(defineMorpCon({
  name: 'volume-levels',
  title: 'Volume Levels',
  category: 'audio-video',
  tier: 'paid',
  tags: ['volume', 'sound', 'speaker', 'level', 'mute', 'muted', 'low', 'high', 'audio'],
  states: ['muted', 'low', 'high'],
  duration: 480,
  parts: {
    speaker: { d: polygon([3, 9.5], [6.5, 9.5], [11, 5.5], [11, 18.5], [6.5, 14.5], [3, 14.5]), origin: [7, 12] },
    near: {
      d: bend(15.5, 9.5, 18, 12, 20.5, 14.5, 14),
      low: { d: wave(4.5, 45) },
      high: { d: wave(4.5, 45) },
    },
    far: {
      d: bend(20.5, 9.5, 18, 12, 15.5, 14.5, 14),
      low: { d: wave(4.5, 45), opacity: 0, draw: 0 },
      high: { d: wave(8.5, 50) },
    },
  },
  transitions: {
    'muted>low': { near: { ease: 'inOut' }, far: { span: 0.4, ease: 'out' }, speaker: { pop: 0.08 } },
    'low>high': { far: { ease: 'outBack' }, speaker: { pop: 0.1 } },
    'high>muted': { near: { delay: 0.1, span: 0.9 }, far: { span: 0.9 } },
    'low>muted': { far: { delay: 0.4, span: 0.6, ease: 'out' } },
  },
}));
