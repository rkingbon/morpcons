/** @mc-source  Rhombus: tall ↔ wide — the rhombus squashes vertically and stretches sideways with a springy settle, keeping its four corners. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { polygon } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'diamond',
  title: 'Rhombus',
  category: 'geometry',
  tier: 'paid',
  tags: ['rhombus', 'diamond', 'lozenge', 'shape', 'kite'],
  states: ['tall', 'wide'],
  duration: 640,
  parts: {
    shape: {
      d: polygon([12, 2.5], [18.5, 12], [12, 21.5], [5.5, 12]),
      wide: { d: polygon([12, 6], [21.5, 12], [12, 18], [2.5, 12]) },
    },
  },
  timing: {
    shape: { span: 1, ease: 'spring' },
  },
}));
