/** @mc-source  Tower Crane: idle ↔ lifting — the hook line shortens, hoisting a beam that swings gently under the jib. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const hook = (y) => line(17, 5.5, 17, y);
const sling = (y) => poly([14.5, y + 2.5], [17, y], [19.5, y + 2.5]);
const beam = (y) => line(14, y + 2.5, 20, y + 2.5);
const PIVOT = [17, 5.5];

export default registerMorpCon(defineMorpCon({
  name: 'tower-crane',
  title: 'Tower Crane',
  category: 'architecture',
  tier: 'paid',
  tags: ['crane', 'construction', 'lifting', 'site', 'building'],
  states: ['idle', 'lifting'],
  duration: 650,
  parts: {
    ground: { d: line(4, 21, 10, 21) },
    mast: { d: line(7, 21, 7, 5.5) },
    jib: { d: line(3, 5.5, 20.5, 5.5) },
    peak: { d: poly([4, 5.5], [7, 2.5], [13, 5.5]) },
    hook: { d: hook(13), origin: PIVOT, lifting: { d: hook(8) } },
    sling: { d: sling(13), origin: PIVOT, lifting: { d: sling(8) } },
    beam: { d: beam(13), origin: PIVOT, lifting: { d: beam(8) } },
  },
  loops: {
    lifting: (t) => {
      const r = 3.5 * Math.sin(t / 420);
      return { hook: { rotate: r }, sling: { rotate: r }, beam: { rotate: r } };
    },
  },
  timing: {
    hook: { ease: 'inOut' },
    sling: { ease: 'inOut' },
    beam: { ease: 'inOut' },
  },
}));
