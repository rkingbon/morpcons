/** @mc-source  Multi-Room Audio: one ↔ all — the single speaker shrinks as two more join it, and link lines draw up into a shared group bracket. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, rect } from '../shapes.js';

const LINK = 'M 4.5 10 L 4.5 4.5 L 19.5 4.5 L 19.5 10 M 12 4.5 L 12 10';
const side = (x) => ({
  d: rect(x, 10, 5, 10, 1.5), origin: [x + 2.5, 15], opacity: 0, scale: 0.3,
  all: { opacity: 1, scale: 1 },
});
const cone = (x) => ({ d: circle(x + 2.5, 16.5, 1.2), origin: [x + 2.5, 15], opacity: 0, scale: 0.3, all: { opacity: 1, scale: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'multiroom',
  title: 'Multi-Room Audio',
  category: 'audio-video',
  tier: 'paid',
  tags: ['multiroom', 'speakers', 'group', 'home'],
  states: ['one', 'all'],
  duration: 720,
  parts: {
    body: { d: rect(7, 3, 10, 18, 2.5), all: { d: rect(9.5, 10, 5, 10, 1.5) } },
    woofer: { d: circle(12, 15, 3), all: { d: circle(12, 16.5, 1.2) } },
    tweeter: { d: circle(12, 7.5, 1), opacity: 1, all: { d: circle(12, 12.5, 0), opacity: 0 } },
    left: side(2),
    leftCone: cone(2),
    right: side(17),
    rightCone: cone(17),
    link: { d: LINK, draw: 0, all: { draw: 1 } },
  },
  timing: {
    left: { delay: 0.2, span: 0.6, ease: 'outBack' }, leftCone: { delay: 0.2, span: 0.6, ease: 'outBack' },
    right: { delay: 0.3, span: 0.6, ease: 'outBack' }, rightCone: { delay: 0.3, span: 0.6, ease: 'outBack' },
    link: { delay: 0.55, span: 0.45 }, body: { span: 0.5 }, woofer: { span: 0.5 }, tweeter: { span: 0.4 },
  },
  transitions: {
    'all>one': { link: { delay: 0, span: 0.35 }, left: { delay: 0.15, span: 0.4, ease: 'in' }, leftCone: { delay: 0.15, span: 0.4, ease: 'in' }, right: { delay: 0.15, span: 0.4, ease: 'in' }, rightCone: { delay: 0.15, span: 0.4, ease: 'in' }, body: { delay: 0.45, span: 0.55 }, woofer: { delay: 0.45, span: 0.55 }, tweeter: { delay: 0.6, span: 0.4 } },
  },
}));
