/** @mc-source  Letter Spacing: tight ↔ loose — the letters A and V drift apart while the double arrow beneath them stretches to match. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const W = 3.2; // half-width of a letter
const Y0 = 3;
const Y1 = 14;
const A = (c) => poly([c - W, Y1], [c, Y0], [c + W, Y1]) + ' ' + line(c - 2, 10.5, c + 2, 10.5);
const V = (c) => poly([c - W, Y0], [c, Y1], [c + W, Y0]);
const AY = 19.5;
const left = (x) => poly([x + 2, AY - 2], [x, AY], [x + 2, AY + 2]);
const right = (x) => poly([x - 2, AY - 2], [x, AY], [x - 2, AY + 2]);

export default registerMorpCon(defineMorpCon({
  name: 'letter-spacing',
  title: 'Letter Spacing',
  category: 'text',
  tier: 'paid',
  tags: ['letter spacing', 'tracking', 'kerning', 'spacing', 'typography', 'text'],
  states: ['tight', 'loose'],
  duration: 520,
  parts: {
    a: { d: A(8.8), loose: { d: A(6) } },
    v: { d: V(15.2), loose: { d: V(18) } },
    stem: { d: line(8, AY, 16, AY), loose: { d: line(3, AY, 21, AY) } },
    hl: { d: left(8), loose: { d: left(3) } },
    hr: { d: right(16), loose: { d: right(21) } },
  },
  timing: {
    a: { ease: 'outBack' }, v: { ease: 'outBack' },
    stem: { delay: 0.08, span: 0.92, ease: 'outBack' },
    hl: { delay: 0.08, span: 0.92, ease: 'outBack' },
    hr: { delay: 0.08, span: 0.92, ease: 'outBack' },
  },
  transitions: {
    'loose>tight': { a: { ease: 'inOut' }, v: { ease: 'inOut' }, stem: { delay: 0, span: 1, ease: 'inOut' }, hl: { delay: 0, span: 1, ease: 'inOut' }, hr: { delay: 0, span: 1, ease: 'inOut' } },
  },
}));
