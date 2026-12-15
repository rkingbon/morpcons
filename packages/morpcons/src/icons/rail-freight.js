/** @mc-source  Rail Freight: idle → moving — the freight train rolls on while the track ties stream past beneath it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const ties = [4, 8, 12, 16, 20];
const train = ['loco', 'cab', 'car', 'link'];

export default registerMorpCon(defineMorpCon({
  name: 'rail-freight',
  title: 'Rail Freight',
  category: 'shipping',
  tier: 'paid',
  tags: ['rail', 'freight train', 'cargo', 'railway', 'transport'],
  states: ['idle', 'moving'],
  duration: 600,
  parts: {
    loco: { d: 'M 3 16 L 3 9.5 C 3 8.7 3.7 8 4.5 8 L 8 8 L 8 5 L 11.5 5 L 11.5 16 Z' },
    cab: { d: line(8, 8, 11.5, 8) },
    car: { d: rect(13, 7.5, 8.5, 8.5, 1) },
    link: { d: line(11.5, 14, 13, 14) },
    rail: { d: line(2, 19, 22, 19) },
    ...Object.fromEntries(ties.map((x, i) => [`t${i}`, { d: line(x, 19, x, 21) }])),
  },
  loops: {
    moving: (t) => {
      const out = Object.fromEntries(train.map((k) => [k, { y: -0.3 * Math.abs(Math.sin(t / 110)) }]));
      const s = (t / 70) % 4;
      ties.forEach((x, i) => {
        const nx = x - s < 2 ? x - s + 20 : x - s;
        out[`t${i}`] = { x: nx - x, opacity: Math.min(1, (nx - 2) / 2, (22 - nx) / 2) };
      });
      return out;
    },
  },
  transitions: {
    'idle>moving': Object.fromEntries(train.map((k) => [k, { span: 0.4, hop: 0.5 }])),
  },
}));
