/** @mc-source  Bamboo: short ↔ tall — one short jointed stalk grows taller, a second stalk shoots up beside it and the leaves unfurl. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line, rect } from '../shapes.js';

const BOT = 21.5;
const W = 3;
const stalk = (x, top) => rect(x, top, W, BOT - top, 1);
const node = (x, y) => line(x - 1.2, y, x + W + 1.2, y);
const leaf = (x, y, dx, dy) => {
  const nx = -dy * 0.3, ny = dx * 0.3;
  return blob([[x, y, 0], [x + dx / 2 + nx, y + dy / 2 + ny], [x + dx, y + dy, 0], [x + dx / 2 - nx, y + dy / 2 - ny]]);
};
const AS = 9, AT = 5; // stalk A x: short, tall
const BX = 15;

export default registerMorpCon(defineMorpCon({
  name: 'bamboo',
  title: 'Bamboo',
  category: 'outdoors',
  tier: 'paid',
  tags: ['bamboo', 'plant', 'zen', 'growth', 'asia'],
  states: ['short', 'tall'],
  duration: 650,
  parts: {
    a: { d: stalk(AS, 12.5), tall: { d: stalk(AT, 7) } },
    b: { d: rect(BX, 21, W, 0.5, 1), opacity: 0, tall: { d: stalk(BX, 10.5), opacity: 1 } },
    a0: { d: node(AS, 17), tall: { d: node(AT, 17) } },
    a1: { d: node(AS, 15), opacity: 0, tall: { d: node(AT, 12.5), opacity: 1 } },
    b0: { d: node(BX, 19), opacity: 0, tall: { d: node(BX, 18), opacity: 1 } },
    b1: { d: node(BX, 17), opacity: 0, tall: { d: node(BX, 14.5), opacity: 1 } },
    la: { d: leaf(AS + 1.5, 12, 4.5, -4), origin: [AS + 1.5, 12], tall: { d: leaf(AT + 1.5, 6.5, -3.2, -3.2), origin: [AT + 1.5, 6.5] } },
    lb: { d: leaf(BX + 1.5, 10, 4.5, -4), origin: [BX + 1.5, 10], scale: 0, tall: { scale: 1 } },
  },
  transitions: {
    'short>tall': {
      a: { span: 0.7, ease: 'out' }, a0: { span: 0.7, ease: 'out' }, la: { span: 0.75, ease: 'outBack' },
      a1: { delay: 0.2, span: 0.5, ease: 'out' },
      b: { delay: 0.15, span: 0.7, ease: 'out' },
      b0: { delay: 0.35, span: 0.4 }, b1: { delay: 0.45, span: 0.4 },
      lb: { delay: 0.65, span: 0.35, ease: 'outBack' },
    },
    'tall>short': {
      lb: { span: 0.3, ease: 'in' },
      b1: { span: 0.3 }, b0: { delay: 0.05, span: 0.3 },
      b: { delay: 0.1, span: 0.7, ease: 'inOut' },
      a1: { span: 0.4 },
      a: { delay: 0.2, span: 0.8, ease: 'inOut' }, a0: { delay: 0.2, span: 0.8, ease: 'inOut' }, la: { delay: 0.2, span: 0.8, ease: 'inOut' },
    },
  },
}));
