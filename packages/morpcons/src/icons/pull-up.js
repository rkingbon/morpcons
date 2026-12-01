/** @mc-source  Pull-Up: hanging ↔ up — the figure under the bar pulls itself up until its chin clears the bar. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

const headHang = circle(12, 12.2, 1.9);
const headUp = circle(12, 4.6, 1.9);

export default registerMorpCon(defineMorpCon({
  name: 'pull-up',
  title: 'Pull-Up',
  category: 'fitness',
  tier: 'paid',
  tags: ['pull-up', 'chin-up', 'bar', 'strength', 'calisthenics'],
  states: ['hanging', 'up'],
  duration: 600,
  parts: {
    gap: { role: 'mask', d: headHang, fill: 1, maskWidth: 2, up: { d: headUp } },
    bar: { d: line(2.5, 8, 21.5, 8), mask: 'gap' },
    head: { d: headHang, up: { d: headUp } },
    armL: { d: poly([6.5, 8], [7.5, 12], [11, 15.5]), up: { d: poly([6.5, 8], [7, 12.5], [11, 10.5]) } },
    armR: { d: poly([17.5, 8], [16.5, 12], [13, 15.5]), up: { d: poly([17.5, 8], [17, 12.5], [13, 10.5]) } },
    torso: { d: line(12, 15.5, 12, 19), up: { d: line(12, 10.5, 12, 14) } },
    legs: { d: poly([10.5, 22], [12, 19], [13.5, 22]), up: { d: poly([10.5, 17], [12, 14], [13.5, 17]) } },
  },
  transitions: {
    'hanging>up': {
      armL: { ease: 'inOut' }, armR: { ease: 'inOut' },
      head: { ease: 'inOut', pop: 0.08 }, gap: { ease: 'inOut' },
      torso: { ease: 'inOut' }, legs: { delay: 0.08, span: 0.92, ease: 'inOut' },
    },
    'up>hanging': {
      head: { ease: 'out' }, gap: { ease: 'out' }, armL: { ease: 'out' }, armR: { ease: 'out' },
      torso: { ease: 'out' }, legs: { ease: 'spring' },
    },
  },
}));
