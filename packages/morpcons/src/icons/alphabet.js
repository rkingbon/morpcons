/** @mc-source  Alphabet: shuffled ↔ sorted — the jumbled C A B slide (A hopping over) into A B C on one baseline. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line, poly } from '../shapes.js';

const open = { closed: false };
// Glyphs drawn in their sorted places; the shuffled order is an offset.
const A = { legs: poly([2.2, 17], [4.4, 7], [6.6, 17]), bar: line(3.2, 13.4, 5.6, 13.4) };
const bx = 9.8;
const B = {
  stem: line(bx, 7, bx, 17),
  bowls: blob(
    [[bx, 7, 0], [bx + 1.8, 7], [bx + 3.2, 9.4], [bx + 1.8, 11.8, 0], [bx, 11.8, 0], [bx + 2, 11.8, 0], [bx + 3.6, 14.4], [bx + 2, 17], [bx, 17, 0]],
    open,
  ),
};
// C: an open oval stroke, 7 points from upper right round to lower right
const C = blob(
  Array.from({ length: 7 }, (_, i) => {
    const a = ((-50 - i * (260 / 6)) * Math.PI) / 180;
    return [18.9 + 3.3 * Math.cos(a), 12 + 5 * Math.sin(a)];
  }),
  open,
);

// visual centers of the three places
const MID = { a: 4.4, b: 11.6, c: 18.6 };
// shuffled order: C A B, slightly off the baseline
const off = (dx, dy) => ({ x: dx, y: dy, sorted: { x: 0, y: 0 } });
const aOff = off(MID.b - MID.a, 1.5);
const bOff = off(MID.c - MID.b, -1);
const cOff = off(MID.a - MID.c, -1.5);

export default registerMorpCon(defineMorpCon({
  name: 'alphabet',
  title: 'Alphabet',
  category: 'type',
  tier: 'paid',
  tags: ['alphabet', 'abc', 'letters', 'order', 'learn', 'sort'],
  states: ['shuffled', 'sorted'],
  duration: 640,
  parts: {
    aLegs: { d: A.legs, ...aOff },
    aBar: { d: A.bar, ...aOff },
    bStem: { d: B.stem, ...bOff },
    bBowls: { d: B.bowls, ...bOff },
    c: { d: C, origin: [MID.c, 12], ...cOff },
  },
  timing: {
    aLegs: { delay: 0.1, span: 0.9, hop: 5 },
    aBar: { delay: 0.1, span: 0.9, hop: 5 },
    bStem: { span: 0.8 },
    bBowls: { span: 0.8 },
    c: { span: 0.9, pop: -0.3 },
  },
}));
