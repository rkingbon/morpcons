/** @mc-source  UFO: idle → beaming — the saucer's lights blink on and a beam cone spreads down beneath it while it hovers. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const saucer = 'M 2.5 10.5 C 2.5 7.8 21.5 7.8 21.5 10.5 C 21.5 13.2 2.5 13.2 2.5 10.5 Z';
const dome = 'M 8 8.6 C 8 3.6 16 3.6 16 8.6';
const lights = [7, 12, 17];
const hull = ['saucer', 'dome', 'l0', 'l1', 'l2'];

export default registerMorpCon(defineMorpCon({
  name: 'ufo',
  title: 'UFO',
  category: 'games',
  tier: 'paid',
  tags: ['ufo', 'saucer', 'space', 'alien', 'abduction'],
  states: ['idle', 'beaming'],
  duration: 600,
  parts: {
    saucer: { d: saucer },
    dome: { d: dome },
    ...Object.fromEntries(lights.map((x, i) => [`l${i}`, { d: circle(x, 10.5, 0.9), fill: 1 }])),
    beamL: { d: line(9, 15, 9, 15), opacity: 0, beaming: { d: line(9, 15, 5.5, 21.5), opacity: 1 } },
    beamR: { d: line(15, 15, 15, 15), opacity: 0, beaming: { d: line(15, 15, 18.5, 21.5), opacity: 1 } },
    ground: { d: line(12, 21.5, 12, 21.5), opacity: 0, beaming: { d: line(8.5, 21.5, 15.5, 21.5), opacity: 0.4 } },
  },
  loops: {
    beaming: (t) => {
      const y = -0.5 * Math.sin(t / 320);
      const out = Object.fromEntries(hull.map((k) => [k, { y }]));
      lights.forEach((_, i) => { out[`l${i}`] = { y, opacity: 0.6 + 0.4 * Math.cos(t / 180 - i * 2.1) }; });
      return out;
    },
  },
  transitions: {
    'idle>beaming': {
      beamL: { delay: 0.3, span: 0.6, ease: 'out' }, beamR: { delay: 0.3, span: 0.6, ease: 'out' },
      ground: { delay: 0.6, span: 0.4, ease: 'out' },
    },
    'beaming>idle': { ground: { span: 0.3 }, beamL: { span: 0.5, ease: 'in' }, beamR: { span: 0.5, ease: 'in' } },
  },
}));
