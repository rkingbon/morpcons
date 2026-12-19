/** @mc-source  Water Saving: off ↔ on — a down arrow draws inside the drop outline and a leaf sprouts at its side. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'water-saver',
  title: 'Water Saving',
  category: 'ecology',
  tier: 'free',
  tags: ['water', 'saving', 'conserve', 'drop', 'eco'],
  states: ['off', 'on'],
  duration: 600,
  parts: {
    drop: { d: 'M 10.5 3 C 10.5 3 4.5 10 4.5 14.5 A 6 6 0 0 0 16.5 14.5 C 16.5 10 10.5 3 10.5 3 Z', origin: [10.5, 14], on: { x: 0 } },
    shaft: { d: line(10.5, 10, 10.5, 17), draw: 0, on: { draw: 1 } },
    head: { d: poly([8, 14.5], [10.5, 17], [13, 14.5]), opacity: 0, y: -2, on: { opacity: 1, y: 0 } },
    leaf: { d: 'M 16.2 10.5 C 16.2 6.8 18.2 4.6 21.5 4.6 C 21.5 8.2 19.5 10.5 16.2 10.5 Z', origin: [16.2, 10.5], scale: 0, opacity: 0, on: { scale: 1, opacity: 1 } },
  },
  timing: { shaft: { span: 0.5, ease: 'out' }, head: { delay: 0.35, span: 0.5, ease: 'outBack' }, leaf: { delay: 0.3, span: 0.6, ease: 'outBack' } },
  transitions: { 'on>off': { head: { delay: 0, span: 0.4 }, shaft: { delay: 0.1, span: 0.5 }, leaf: { delay: 0, span: 0.5 } } },
}));
