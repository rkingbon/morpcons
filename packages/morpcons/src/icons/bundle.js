/** @mc-source  Bundle: separate ↔ bundled — three items slide together and a ribbon band wraps around them with a bow. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const item = (x, y, h, dx, dy, r) => ({ d: rect(x, y, 5, h, 1), origin: [x + 2.5, y + h / 2], x: dx, y: dy, rotate: r, bundled: { x: 0, y: 0, rotate: 0 } });

export default registerMorpCon(defineMorpCon({
  name: 'bundle',
  title: 'Bundle',
  category: 'retail',
  tier: 'paid',
  tags: ['bundle', 'pack', 'combo', 'set', 'multi-buy'],
  states: ['separate', 'bundled'],
  duration: 800,
  parts: {
    a: item(4.5, 11, 10, -2.5, -1.5, -10),
    b: item(9.5, 8, 13, 0, 0, 0),
    c: item(14.5, 10, 11, 2.5, -2.5, 10),
    band: { d: line(3, 15, 21, 15), draw: 0, opacity: 0, bundled: { draw: 1, opacity: 1 } },
    bow: {
      d: 'M 12 15 C 8.5 11.5 8.5 18.5 12 15 C 15.5 11.5 15.5 18.5 12 15',
      origin: [12, 15], opacity: 0, scale: 0.2, bundled: { opacity: 1, scale: 1 },
    },
  },
  timing: {
    a: { span: 0.45 }, b: { span: 0.45 }, c: { span: 0.45 },
    band: { delay: 0.4, span: 0.4 }, bow: { delay: 0.7, span: 0.3, ease: 'outBack' },
  },
  transitions: {
    'bundled>separate': { bow: { delay: 0, span: 0.25 }, band: { delay: 0.15, span: 0.3 }, a: { delay: 0.45, span: 0.55 }, b: { delay: 0.45, span: 0.55 }, c: { delay: 0.45, span: 0.55 } },
  },
}));
