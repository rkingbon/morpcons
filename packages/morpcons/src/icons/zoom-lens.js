/** @mc-source  Zoom Lens: wide ↔ tele — the inner barrel slides forward out of the lens body, carrying the front glass with it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const front = (x) => ({
  barrel: poly([11, 8], [x, 8], [x, 16], [11, 16]),
  glass: `M ${x} 8 A 1.6 4 0 0 1 ${x} 16 A 1.6 4 0 0 1 ${x} 8`,
});
const W = front(15);
const T = front(19.5);

export default registerMorpCon(defineMorpCon({
  name: 'zoom-lens',
  title: 'Zoom Lens',
  category: 'camera',
  tier: 'paid',
  tags: ['zoom', 'lens', 'telephoto', 'focal'],
  states: ['wide', 'tele'],
  duration: 560,
  parts: {
    body: { d: rect(3, 6, 8, 12, 1.5) },
    grip: { d: line(7, 6, 7, 18) },
    barrel: { d: W.barrel, tele: { d: T.barrel } },
    glass: { d: W.glass, tele: { d: T.glass } },
  },
  timing: { barrel: { ease: 'outBack' }, glass: { ease: 'outBack' } },
}));
