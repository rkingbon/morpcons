/** @mc-source  Nut and Bolt: loose ↔ tight — the nut spins up the thread (its faces rolling past each other) until it seats under the bolt head. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const nut = (y) => rect(6.5, y, 11, 4, 1);
const LOOSE = 15.5;
const TIGHT = 8.5;

export default registerMorpCon(defineMorpCon({
  name: 'nut-bolt',
  title: 'Nut and Bolt',
  category: 'workshop',
  tier: 'paid',
  tags: ['nut', 'bolt', 'fasten', 'hardware'],
  states: ['loose', 'tight'],
  duration: 640,
  parts: {
    // hides the shank behind the nut
    cover: { role: 'mask', d: nut(LOOSE), fill: 1, tight: { d: nut(TIGHT) } },
    head: { d: rect(7, 3, 10, 3.5, 1) },
    shank: { d: 'M 10 6.5 L 10 19.5 C 10 20.05 10.45 20.5 11 20.5 L 13 20.5 C 13.55 20.5 14 20.05 14 19.5 L 14 6.5', mask: 'cover' },
    nut: { d: nut(LOOSE), tight: { d: nut(TIGHT) } },
    // two face edges that roll past each other as the nut turns
    faceA: { d: line(10, LOOSE + 0.5, 10, LOOSE + 3.5), tight: { d: line(14, TIGHT + 0.5, 14, TIGHT + 3.5) } },
    faceB: { d: line(14, LOOSE + 0.5, 14, LOOSE + 3.5), tight: { d: line(10, TIGHT + 0.5, 10, TIGHT + 3.5) } },
  },
  transitions: {
    'loose>tight': { head: { delay: 0.85, span: 0.15, shake: 0.3 } },
  },
}));
