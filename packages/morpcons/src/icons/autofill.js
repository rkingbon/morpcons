/** @mc-source  Autofill: empty ↔ filled — the key slides along the field and password dots pop in behind it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const KX = 17.5; // key position when filled
const BACK = 6.5 - KX; // offset of the key when empty
const DOTS = [5.5, 8.75, 12];

const dots = {};
DOTS.forEach((x, i) => {
  dots[`p${i}`] = { d: line(x, 12, x, 12), origin: [x, 12], scale: 0, opacity: 0, filled: { scale: 1, opacity: 1 } };
});

export default registerMorpCon(defineMorpCon({
  name: 'autofill',
  title: 'Autofill',
  category: 'identity',
  tier: 'paid',
  tags: ['autofill', 'password manager', 'keychain', 'saved login', 'fill', 'credentials'],
  states: ['empty', 'filled'],
  duration: 620,
  parts: {
    field: { d: rect(2, 5.5, 20, 13, 3) },
    bow: { d: circle(KX, 14, 2), x: BACK, filled: { x: 0 } },
    blade: { d: poly([KX, 12], [KX, 8.5], [KX + 2, 8.5]), x: BACK, filled: { x: 0 } },
    ...dots,
  },
  transitions: {
    'empty>filled': {
      bow: { span: 0.8, ease: 'inOut' },
      blade: { span: 0.8, ease: 'inOut' },
      p0: { delay: 0.3, span: 0.35, ease: 'outBack' },
      p1: { delay: 0.45, span: 0.35, ease: 'outBack' },
      p2: { delay: 0.6, span: 0.35, ease: 'outBack' },
    },
    'filled>empty': {
      p2: { span: 0.3, ease: 'in' },
      p1: { delay: 0.12, span: 0.3, ease: 'in' },
      p0: { delay: 0.24, span: 0.3, ease: 'in' },
      bow: { delay: 0.1, span: 0.9, ease: 'inOut' },
      blade: { delay: 0.1, span: 0.9, ease: 'inOut' },
    },
  },
}));
