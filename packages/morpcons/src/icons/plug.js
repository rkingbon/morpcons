/** @mc-source  Unplugged ↔ plugged — the plug slides up into the wall with a small spark. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const body = (t) => `M 6.5 ${t} L 17.5 ${t} L 17.5 ${t + 3} A 4 4 0 0 1 13.5 ${t + 7} L 10.5 ${t + 7} A 4 4 0 0 1 6.5 ${t + 3} Z`;
const prongs = (t, len) => `M 9.5 ${t} L 9.5 ${t - len} M 14.5 ${t} L 14.5 ${t - len}`;

export default registerMorpCon(defineMorpCon({
  name: 'plug',
  title: 'Plug',
  category: 'hardware',
  tier: 'paid',
  tags: ['plug', 'unplug', 'power', 'connect', 'disconnect', 'socket', 'outlet', 'plugged'],
  states: ['unplugged', 'plugged'],
  duration: 520,
  parts: {
    wall: { d: line(4.5, 3, 19.5, 3) },
    prongs: { d: prongs(10, 3.5), plugged: { d: prongs(6.5, 2) } },
    body: { d: body(10), plugged: { d: body(6.5) } },
    cable: { d: line(12, 17, 12, 21.5), plugged: { d: line(12, 13.5, 12, 21.5) } },
    sparkL: { d: line(6, 5, 5, 5.5), opacity: 0, plugged: { d: line(4.5, 6, 2.5, 7) } },
    sparkR: { d: line(18, 5, 19, 5.5), opacity: 0, plugged: { d: line(19.5, 6, 21.5, 7) } },
  },
  transitions: {
    'unplugged>plugged': {
      prongs: { span: 0.55, ease: 'in' },
      body: { span: 0.55, ease: 'in' },
      cable: { span: 0.55, ease: 'in' },
      wall: { delay: 0.45, span: 0.4, pop: 0.06 },
      sparkL: { delay: 0.5, span: 0.5, ease: 'out', flash: 1 },
      sparkR: { delay: 0.5, span: 0.5, ease: 'out', flash: 1 },
    },
    'plugged>unplugged': {
      prongs: { ease: 'outBack' },
      body: { ease: 'outBack' },
      cable: { ease: 'outBack' },
    },
  },
}));
