/** @mc-source  Cipher: plain ↔ encrypted — three letters shift one after another and scramble into different letters. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

// Every letter is one 5-point stroke, so any letter morphs into any other.
const T = 7, B = 17;
const glyphs = (cx) => ({
  N: poly([cx - 2.2, B], [cx - 2.2, T], [cx - 2.2, T], [cx + 2.2, B], [cx + 2.2, T]),
  V: poly([cx - 2.4, T], [cx - 2.4, T], [cx, B], [cx + 2.4, T], [cx + 2.4, T]),
  Z: poly([cx - 2.2, T], [cx + 2.2, T], [cx + 2.2, T], [cx - 2.2, B], [cx + 2.2, B]),
  L: poly([cx - 2.2, T], [cx - 2.2, B], [cx - 2.2, B], [cx - 2.2, B], [cx + 2.2, B]),
  T: poly([cx - 2.4, T], [cx, T], [cx + 2.4, T], [cx, T], [cx, B]),
});
const X = [5, 12, 19];
const g = X.map(glyphs);

const letter = (i, plain, enc) => ({ d: g[i][plain], origin: [X[i], 12], encrypted: { d: g[i][enc] } });

export default registerMorpCon(defineMorpCon({
  name: 'cipher',
  title: 'Cipher',
  category: 'type',
  tier: 'paid',
  tags: ['cipher', 'encrypt', 'code', 'scramble', 'secret', 'encode'],
  states: ['plain', 'encrypted'],
  duration: 600,
  parts: {
    c1: letter(0, 'N', 'Z'),
    c2: letter(1, 'V', 'T'),
    c3: letter(2, 'Z', 'L'),
  },
  timing: {
    c1: { span: 0.7, pop: -0.2 },
    c2: { delay: 0.15, span: 0.7, pop: -0.2 },
    c3: { delay: 0.3, span: 0.7, pop: -0.2 },
  },
}));
