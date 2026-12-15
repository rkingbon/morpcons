/** @mc-source  Mobile Data: off ↔ on — the slash erases and the up/down arrows pulse in turn. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const slash = line(3.5, 3.5, 20.5, 20.5);

export default registerMorpCon(defineMorpCon({
  name: 'mobile-data',
  title: 'Mobile Data',
  category: 'networks',
  tier: 'paid',
  tags: ['mobile data', 'cellular', '4g', '5g', 'data', 'lte'],
  states: ['off', 'on'],
  duration: 480,
  parts: {
    gap: { role: 'mask', d: slash, maskWidth: 2.6, draw: 1, on: { draw: 0 } },
    upStem: { d: line(8, 20, 8, 4), mask: 'gap' },
    upHead: { d: poly([4, 8], [8, 4], [12, 8]), mask: 'gap' },
    downStem: { d: line(16, 4, 16, 20), mask: 'gap' },
    downHead: { d: poly([12, 16], [16, 20], [20, 16]), mask: 'gap' },
    slash: { d: slash, draw: 1, on: { draw: 0 } },
  },
  loops: {
    // the up arrow nudges up, then the down arrow nudges down
    on: (t) => {
      const p = (t / 1400) % 1;
      const up = Math.pow(Math.max(0, Math.sin(p * Math.PI * 2)), 2);
      const down = Math.pow(Math.max(0, -Math.sin(p * Math.PI * 2)), 2);
      return {
        upStem: { y: -1.2 * up },
        upHead: { y: -1.2 * up },
        downStem: { y: 1.2 * down },
        downHead: { y: 1.2 * down },
      };
    },
  },
  transitions: {
    'off>on': {
      slash: { span: 0.5 },
      gap: { span: 0.5 },
      upHead: { delay: 0.35, span: 0.5, hop: 1.5 },
      upStem: { delay: 0.35, span: 0.5, hop: 1.5 },
      downHead: { delay: 0.5, span: 0.5, hop: -1.5 },
      downStem: { delay: 0.5, span: 0.5, hop: -1.5 },
    },
    'on>off': { slash: { ease: 'out', span: 0.7 }, gap: { ease: 'out', span: 0.7 } },
  },
}));
