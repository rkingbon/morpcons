/** @mc-source  Archery: drawn ↔ released — the bowstring snaps straight and the arrow shoots forward with speed lines. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const arrow = ['shaft', 'head', 'fletch'];
const fly = { x: 4 };

export default registerMorpCon(defineMorpCon({
  name: 'archery',
  title: 'Archery',
  category: 'fitness',
  tier: 'paid',
  tags: ['archery', 'bow', 'arrow', 'aim', 'shoot'],
  states: ['drawn', 'released'],
  duration: 560,
  parts: {
    bow: { d: 'M 12 3.5 Q 21 12 12 20.5' },
    string: { d: 'M 12 3.5 L 6 12 L 12 20.5', released: { d: 'M 12 3.5 L 12 12 L 12 20.5' } },
    shaft: { d: line(6, 12, 19, 12), released: fly },
    head: { d: 'M 16 9 L 19.5 12 L 16 15', released: fly },
    fletch: { d: 'M 6 12 L 3.5 9.5 M 6 12 L 3.5 14.5', opacity: 1, released: { ...fly, opacity: 1 } },
    z1: { d: line(2.5, 8, 6, 8), draw: 0, opacity: 0, released: { draw: 1, opacity: 1 } },
    z2: { d: line(2.5, 16, 6, 16), draw: 0, opacity: 0, released: { draw: 1, opacity: 1 } },
  },
  transitions: {
    'drawn>released': {
      string: { span: 0.45, ease: 'spring' },
      ...Object.fromEntries(arrow.map((k) => [k, { span: 0.55, ease: 'out' }])),
      z1: { delay: 0.35, span: 0.5, ease: 'out' },
      z2: { delay: 0.35, span: 0.5, ease: 'out' },
    },
    'released>drawn': {
      z1: { span: 0.3 },
      z2: { span: 0.3 },
      string: { delay: 0.2, span: 0.8, ease: 'inOut' },
      ...Object.fromEntries(arrow.map((k) => [k, { delay: 0.2, span: 0.8, ease: 'inOut' }])),
    },
  },
}));
