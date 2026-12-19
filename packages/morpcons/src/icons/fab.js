/** @mc-source  Floating Button: closed ↔ open — the round plus button in the screen corner turns into an x as three action dots fan out above it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar, rect } from '../shapes.js';

const C = [15.5, 15.5];
const dot = (deg, i) => {
  const [x, y] = polar(C[0], C[1], 7, deg);
  return { d: circle(C[0], C[1], 0.7), fill: 1, opacity: 0, scale: 0.3, origin: C, open: { d: circle(x, y, 0.7), opacity: 1, scale: 1 } };
};

export default registerMorpCon(defineMorpCon({
  name: 'fab',
  title: 'Floating Button',
  category: 'layout',
  tier: 'paid',
  tags: ['fab', 'floating action', 'add', 'speed dial', 'button', 'create'],
  states: ['closed', 'open'],
  duration: 560,
  parts: {
    screen: { d: rect(3, 3, 18, 18, 2.5) },
    button: { d: circle(C[0], C[1], 3.6) },
    plus: { d: `${line(15.5, 14.1, 15.5, 16.9)} ${line(14.1, 15.5, 16.9, 15.5)}`, origin: C, open: { rotate: 45 } },
    a: dot(-90, 0),
    b: dot(-135, 1),
    c: dot(180, 2),
  },
  timing: {
    plus: { span: 0.7, ease: 'outBack' },
    a: { delay: 0.15, span: 0.7, ease: 'outBack' },
    b: { delay: 0.25, span: 0.7, ease: 'outBack' },
    c: { delay: 0.3, span: 0.7, ease: 'outBack' },
  },
  transitions: { 'open>closed': { a: { delay: 0, span: 0.6 }, b: { delay: 0, span: 0.6 }, c: { delay: 0, span: 0.6 } } },
}));
