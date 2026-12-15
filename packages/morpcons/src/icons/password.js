/** @mc-source  Password: hidden ↔ shown — the field grows tall enough for an eye that opens around the middle dot, which becomes its pupil, while the outer dots slide out to its corners. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, rect } from '../shapes.js';

const f = (v) => Math.round(v * 1000) / 1000;
// almond eye centred at (12, 12): half width w, half height h
const almond = (w, h) => {
  const k = h / 7;
  const s = w / 9.5;
  const X = (v) => f(12 + v * s);
  const Y = (v) => f(12 + v * k);
  return `M ${X(-9.5)} ${Y(0)} C ${X(-7.2)} ${Y(-4.6)} ${X(-3.9)} ${Y(-7)} ${X(0)} ${Y(-7)} C ${X(3.9)} ${Y(-7)} ${X(7.2)} ${Y(-4.6)} ${X(9.5)} ${Y(0)} C ${X(7.2)} ${Y(4.6)} ${X(3.9)} ${Y(7)} ${X(0)} ${Y(7)} C ${X(-3.9)} ${Y(7)} ${X(-7.2)} ${Y(4.6)} ${X(-9.5)} ${Y(0)} Z`;
};

export default registerMorpCon(defineMorpCon({
  name: 'password',
  title: 'Password',
  category: 'identity',
  tier: 'free',
  tags: ['password', 'secret', 'masked', 'show password', 'field', 'credentials'],
  states: ['hidden', 'shown'],
  duration: 560,
  parts: {
    field: { d: rect(2, 6.5, 20, 11, 3), shown: { d: rect(2, 4.5, 20, 15, 3.5) } },
    eye: { d: almond(5, 0), opacity: 0, shown: { d: almond(7, 4), opacity: 1 } },
    d0: { d: circle(7, 12, 1.4), fill: 1, shown: { d: circle(5.5, 12, 0.2), opacity: 0 } },
    d1: { d: circle(12, 12, 1.4), fill: 1, shown: { d: circle(12, 12, 1.6) } },
    d2: { d: circle(17, 12, 1.4), fill: 1, shown: { d: circle(18.5, 12, 0.2), opacity: 0 } },
  },
  transitions: {
    'hidden>shown': {
      d0: { span: 0.4, ease: 'in' }, d2: { span: 0.4, ease: 'in' },
      field: { span: 0.6, ease: 'out' },
      eye: { delay: 0.25, span: 0.75, ease: 'outBack' },
      d1: { delay: 0.35, span: 0.6, ease: 'outBack', pop: 0.2 },
    },
    'shown>hidden': {
      eye: { span: 0.5, ease: 'in' },
      d1: { span: 0.5 },
      field: { delay: 0.2, span: 0.6, ease: 'inOut' },
      d0: { delay: 0.45, span: 0.55, ease: 'out' }, d2: { delay: 0.45, span: 0.55, ease: 'out' },
    },
  },
}));
