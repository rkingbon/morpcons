/** @mc-source  Blowtorch: off ↔ on — a pointed flame jets out of the nozzle and flickers, a hot core line inside it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line, rect } from '../shapes.js';

const TIP = [14.5, 9];
const [tx, ty] = TIP;
const flame = (len, h) => blob([[tx, ty - h, 0.6], [tx + len * 0.55, ty - h * 0.7, 1], [tx + len, ty, 0], [tx + len * 0.55, ty + h * 0.7, 1], [tx, ty + h, 0.6]]);

export default registerMorpCon(defineMorpCon({
  name: 'blowtorch',
  title: 'Blowtorch',
  category: 'workshop',
  tier: 'paid',
  tags: ['blowtorch', 'torch', 'flame', 'weld'],
  states: ['off', 'on'],
  duration: 480,
  parts: {
    tank: { d: rect(3.5, 13, 8, 8, 2) },
    neck: { d: line(7.5, 11, 7.5, 13) },
    nozzle: { d: rect(5.5, 7.5, 9, 3, 1) },
    flame: { d: flame(0.4, 0.4), origin: TIP, opacity: 0, on: { d: flame(6.5, 2.2), opacity: 1 } },
    core: { d: line(tx + 1, ty, tx + 1, ty), origin: TIP, opacity: 0, on: { d: line(tx + 1.2, ty, tx + 3.5, ty), opacity: 1 } },
  },
  loops: {
    on: (t) => {
      const s = 1 + 0.06 * Math.sin(t / 50) + 0.04 * Math.sin(t / 23);
      return { flame: { scale: s }, core: { scale: s } };
    },
  },
  transitions: {
    'off>on': { flame: { span: 0.7, ease: 'outBack' }, core: { delay: 0.3, span: 0.6, ease: 'out' } },
    'on>off': { core: { span: 0.3 }, flame: { span: 0.6, ease: 'in' } },
  },
}));
