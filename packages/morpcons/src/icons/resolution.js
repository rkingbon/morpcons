/** @mc-source  Resolution: sd ↔ hd ↔ 4k — the old label shrinks away as the new, bolder one grows in, and the screen frame sharpens its corners. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, rect } from '../shapes.js';

const S = blob([[10, 9.6, 1], [8, 9, 1], [6.3, 10.5, 1], [8.2, 12, 1], [10, 13.5, 1], [8, 15, 1], [6, 14.4, 1]], { closed: false });
const H = 'M 6 9 L 6 15 M 10 9 L 10 15 M 6 12 L 10 12';
const FOUR = 'M 9.5 15 L 9.5 9 L 6 13 L 10.8 13';
const D = 'M 14 9 L 14 15 L 15.5 15 Q 18 15 18 12 Q 18 9 15.5 9 Z';
const K = 'M 14 9 L 14 15 M 18 9 L 14 12.6 M 15.6 11.3 L 18 15';
const C = [12, 12];
// Letter shown only in the given states; scale grows with resolution.
const glyph = (d, on, scale) => {
  const p = { d, origin: C, opacity: 0, scale: 0.5 };
  for (const s of ['sd', 'hd', '4k']) p[s] = on.includes(s) ? { opacity: 1, scale: scale[s] } : { opacity: 0, scale: 0.5 };
  return p;
};
const SC = { sd: 0.85, hd: 0.93, '4k': 1 };

export default registerMorpCon(defineMorpCon({
  name: 'resolution',
  title: 'Resolution',
  category: 'audio-video',
  tier: 'free',
  tags: ['resolution', 'quality', 'hd', '4k'],
  states: ['sd', 'hd', '4k'],
  duration: 560,
  parts: {
    frame: { d: rect(2, 5, 20, 14, 4.5), hd: { d: rect(2, 5, 20, 14, 2.5) }, '4k': { d: rect(2, 5, 20, 14, 1) } },
    s: glyph(S, ['sd'], SC),
    h: glyph(H, ['hd'], SC),
    four: glyph(FOUR, ['4k'], SC),
    d: glyph(D, ['sd', 'hd'], SC),
    k: glyph(K, ['4k'], SC),
  },
  timing: { frame: { span: 0.6, ease: 'out' }, s: { span: 0.7, ease: 'outBack' }, h: { span: 0.7, ease: 'outBack' }, four: { span: 0.7, ease: 'outBack' }, d: { delay: 0.1, span: 0.7, ease: 'outBack' }, k: { delay: 0.1, span: 0.7, ease: 'outBack' } },
}));
