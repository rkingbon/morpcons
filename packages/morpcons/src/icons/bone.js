/** @mc-source  Bone: intact ↔ fractured — a zigzag crack splits the shaft and the halves shift apart. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

// Drawn horizontally around (12, 12), turned −45°. The crack runs from (12.6, 10) to (11.4, 14).
const left = 'M 12.6 10 L 6 10 A 2.3 2.3 0 1 0 3.6 12 A 2.3 2.3 0 1 0 6 14 L 11.4 14';
const right = 'M 12.6 10 L 18 10 A 2.3 2.3 0 1 1 20.4 12 A 2.3 2.3 0 1 1 18 14 L 11.4 14';
const crack = poly([12.6, 10], [11.2, 11.4], [12.8, 12.6], [11.4, 14]);

export default registerMorpCon(defineMorpCon({
  name: 'bone',
  title: 'Bone',
  category: 'health',
  tier: 'paid',
  tags: ['bone', 'fracture', 'orthopedic', 'break', 'skeleton'],
  states: ['intact', 'fractured'],
  duration: 560,
  parts: {
    left: { d: left, rotate: -45, fractured: { rotate: -52, x: -1.6, y: 1.6 } },
    right: { d: right, rotate: -45, fractured: { rotate: -38, x: 1.6, y: -1.6 } },
    crackL: { d: crack, rotate: -45, draw: 0, fractured: { draw: 1, rotate: -52, x: -1.6, y: 1.6 } },
    crackR: { d: crack, rotate: -45, draw: 0, fractured: { draw: 1, rotate: -38, x: 1.6, y: -1.6 } },
  },
  transitions: {
    'intact>fractured': {
      crackL: { span: 0.35, ease: 'linear' },
      crackR: { span: 0.35, ease: 'linear' },
      left: { delay: 0.3, span: 0.7, ease: 'outBack', shake: 0.6 },
      right: { delay: 0.3, span: 0.7, ease: 'outBack', shake: 0.6 },
    },
    'fractured>intact': {
      left: { span: 0.7 },
      right: { span: 0.7 },
      crackL: { delay: 0.4, span: 0.6 },
      crackR: { delay: 0.4, span: 0.6 },
    },
  },
}));
