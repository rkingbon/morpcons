/** @mc-source  Sandpaper: idle ↔ sanding — the sanding block slides back and forth over the board while dust drifts off both ends. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const block = rect(6, 9, 12, 5.5, 1.5);
const grip = 'M 9 9 C 9 6.2 15 6.2 15 9';
const paper = line(6, 16.5, 18, 16.5);
const dust = (x, y) => ({ d: circle(x, y - 1, 0.01), fill: 1, opacity: 0, sanding: { d: circle(x, y, 0.6), opacity: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'sandpaper',
  title: 'Sandpaper',
  category: 'workshop',
  tier: 'paid',
  tags: ['sandpaper', 'sand', 'smooth', 'finish', 'wood'],
  states: ['idle', 'sanding'],
  duration: 480,
  parts: {
    board: { d: line(3, 20.5, 21, 20.5) },
    block: { d: block, sanding: { y: 0.5 } },
    grip: { d: grip, sanding: { y: 0.5 } },
    paper: { d: paper, sanding: { y: 0.5 } },
    d1: dust(3.5, 18),
    d2: dust(20.5, 18),
  },
  loops: {
    sanding: (t) => {
      const s = Math.sin(t / 160);
      const p = (t / 700) % 1;
      const q = (p + 0.5) % 1;
      return {
        block: { x: 1.5 * s },
        grip: { x: 1.5 * s },
        paper: { x: 1.5 * s },
        d1: { y: 0.8 * p, x: -0.3 * p, opacity: 1 - p },
        d2: { y: 0.8 * q, x: 0.3 * q, opacity: 1 - q },
      };
    },
  },
  transitions: {
    'idle>sanding': {
      block: { span: 0.4 },
      grip: { span: 0.4 },
      paper: { span: 0.4 },
      d1: { delay: 0.4, span: 0.6, ease: 'out' },
      d2: { delay: 0.5, span: 0.5, ease: 'out' },
    },
    'sanding>idle': { d1: { span: 0.4 }, d2: { span: 0.4 }, block: { ease: 'outBack' }, grip: { ease: 'outBack' }, paper: { ease: 'outBack' } },
  },
}));
