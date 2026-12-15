/** @mc-source  Flood: normal ↔ rising — the water line climbs up the walls of the little house and a second wave rolls in beneath it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
// four half-waves from x 2 to 22
const wave = (y, a) => {
  let d = `M 2 ${f(y)}`;
  for (let i = 0; i < 4; i++) {
    const x0 = 2 + i * 5, s = i % 2 ? a : -a;
    d += ` C ${f(x0 + 1.8)} ${f(y + s)} ${f(x0 + 3.2)} ${f(y + s)} ${f(x0 + 5)} ${f(y)}`;
  }
  return d;
};
// the water body below a wave, used to hide the submerged walls
const below = (y, a) => `${wave(y, a)} L 22 24 L 2 24 Z`;

export default registerMorpCon(defineMorpCon({
  name: 'flood',
  title: 'Flood',
  category: 'sky',
  tier: 'paid',
  tags: ['flood', 'water', 'rising', 'disaster', 'warning'],
  states: ['normal', 'rising'],
  duration: 750,
  parts: {
    m1: { role: 'mask', d: below(21, 0.6), fill: 1, maskWidth: 1.6, rising: { d: below(14.5, 1) } },
    roof: { d: poly([4.5, 11], [12, 4], [19.5, 11]) },
    walls: { d: 'M 7 9 L 7 20.5 M 17 20.5 L 17 9', mask: 'm1' },
    w1: { d: wave(21, 0.6), rising: { d: wave(14.5, 1) } },
    w2: { d: wave(21, 0.6), draw: 0, opacity: 0, rising: { d: wave(18.8, 1), draw: 1, opacity: 1 } },
  },
  transitions: {
    'normal>rising': { m1: { span: 0.8, ease: 'inOut' }, w1: { span: 0.8, ease: 'inOut' }, w2: { delay: 0.45, span: 0.55, ease: 'out' } },
    'rising>normal': { w2: { span: 0.4 }, m1: { delay: 0.2, span: 0.8 }, w1: { delay: 0.2, span: 0.8 } },
  },
  loops: {
    rising: (t) => {
      const s = 0.6 * Math.sin(t / 360);
      return { w1: { x: s }, m1: { x: s }, w2: { x: -s } };
    },
  },
}));
