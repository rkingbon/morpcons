/** @mc-source  Zigzag: straight ↔ zigzag — a straight line kinks at its points into a sharp zigzag. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

const X = [3, 6.6, 10.2, 13.8, 17.4, 21];
const pts = (amp) => X.map((x, i) => [x, 12 + (i % 2 ? -amp : amp)]);

export default registerMorpCon(defineMorpCon({
  name: 'zigzag',
  title: 'Zigzag',
  category: 'geometry',
  tier: 'paid',
  tags: ['zigzag', 'jagged', 'line', 'pattern', 'chevron'],
  states: ['straight', 'zigzag'],
  duration: 560,
  parts: {
    zz: { d: poly(...pts(0)), zigzag: { d: poly(...pts(3.5)) } },
  },
  transitions: { 'zigzag>straight': { zz: { span: 1, ease: 'inOut' } } },
  timing: {
    zz: { span: 1, ease: 'outBack' },
  },
}));
