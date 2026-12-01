/** @mc-source  Trademark: TM → ® → © — the TM folds into an R as a circle draws round it, then the R curls into a C. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line, polar } from '../shapes.js';

const open = { closed: false };
const N = 9;

// M as 9 points (5 corners, with midpoints on the outer legs)
const M = [[13, 15.5, 0], [13, 11.25, 1], [13, 7, 0], [16, 11.5, 0], [19, 7, 0], [19, 9.8, 1], [19, 12.6, 1], [19, 14, 1], [19, 15.5, 0]];
// R's bowl and leg: from the stem top, round the bowl, back to the stem, then down the leg
const R = [[9.5, 7.5, 0], [12.4, 7.5, 1], [14.6, 9.7, 1], [12.4, 11.9, 0], [9.5, 11.9, 0], [11.3, 11.9, 0], [12.6, 13.5, 1], [13.8, 15, 1], [14.8, 16.5, 0]];
// C: an open arc of 9 points, gap on the right
const Cpts = Array.from({ length: N }, (_, i) => {
  const [x, y] = polar(12, 12, 4.6, -45 - i * (270 / (N - 1)));
  return [x, y, 1];
});
Cpts[0][2] = 0;
Cpts[N - 1][2] = 0;

export default registerMorpCon(defineMorpCon({
  name: 'trademark',
  title: 'Trademark',
  category: 'type',
  tier: 'paid',
  tags: ['trademark', 'registered', 'copyright', 'tm', 'legal', 'brand'],
  states: ['trademark', 'registered', 'copyright'],
  duration: 600,
  parts: {
    ring: { d: circle(12, 12, 9), origin: [12, 12], draw: 0, rotate: -90, registered: { draw: 1, rotate: 0 }, copyright: { draw: 1, rotate: 0 } },
    // TM's T bar → R stem → tucks into the C
    tBar: { d: line(3.5, 7, 10.5, 7), registered: { d: line(9.5, 7.5, 9.5, 16.5) }, copyright: { d: line(8.6, 8.8, 7.6, 12), opacity: 0 } },
    // TM's T stem → shrinks away into the R stem
    tStem: { d: line(7, 7, 7, 15.5), registered: { d: line(9.5, 12, 9.5, 12), opacity: 0 }, copyright: { d: line(9.5, 12, 9.5, 12), opacity: 0 } },
    // M → R bowl and leg → C
    glyph: { d: blob(M, open), registered: { d: blob(R, open) }, copyright: { d: blob(Cpts, open) } },
  },
  transitions: {
    'trademark>registered': {
      tStem: { span: 0.5 },
      tBar: { span: 0.8, ease: 'outBack' },
      glyph: { delay: 0.1, span: 0.9, ease: 'outBack' },
      ring: { delay: 0.3, span: 0.7, ease: 'out' },
    },
    'registered>copyright': {
      tBar: { span: 0.6 },
      glyph: { ease: 'outBack' },
      ring: { pop: 0.06 },
    },
    'copyright>trademark': {
      ring: { span: 0.5, ease: 'in' },
      tBar: { delay: 0.3, span: 0.7 },
      tStem: { delay: 0.35, span: 0.65 },
      glyph: { delay: 0.2, span: 0.8 },
    },
    'registered>trademark': {
      ring: { span: 0.5, ease: 'in' },
      tStem: { delay: 0.35, span: 0.65 },
    },
  },
}));
