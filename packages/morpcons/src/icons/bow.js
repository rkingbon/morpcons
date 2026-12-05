/** @mc-source  Bow: drawn ↔ released — the string snaps straight and the arrow flies off to the right; a fresh arrow slides back in on reload. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'bow',
  title: 'Bow',
  category: 'games',
  tier: 'paid',
  tags: ['bow', 'archery', 'arrow', 'shoot', 'ranged'],
  states: ['drawn', 'released'],
  duration: 460,
  parts: {
    bow: { d: 'M 11 2.5 C 18.5 5.5 18.5 18.5 11 21.5' },
    string: { d: poly([11, 2.5], [4.5, 12], [11, 21.5]), released: { d: poly([11, 2.5], [11, 12], [11, 21.5]) } },
    shaft: { d: line(4.5, 12, 20.5, 12), released: { x: 12, opacity: 0 } },
    head: { d: poly([18, 9.5], [20.5, 12], [18, 14.5]), released: { x: 12, opacity: 0 } },
    whooshA: { d: line(18.5, 8.5, 21.5, 8.5), draw: 0, released: { draw: 1 } },
    whooshB: { d: line(18.5, 15.5, 21.5, 15.5), draw: 0, released: { draw: 1 } },
    fletch: { d: poly([3, 10], [4.5, 12], [3, 14]), released: { x: 12, opacity: 0 } },
  },
  transitions: {
    'drawn>released': {
      string: { span: 0.45, ease: 'spring' },
      shaft: { span: 0.6, ease: 'in' }, head: { span: 0.6, ease: 'in' }, fletch: { span: 0.6, ease: 'in' },
      whooshA: { delay: 0.35, span: 0.5, ease: 'out' }, whooshB: { delay: 0.45, span: 0.5, ease: 'out' },
    },
    'released>drawn': {
      whooshA: { span: 0.3 }, whooshB: { span: 0.3 },
      shaft: { delay: 0.2, span: 0.8, ease: 'out' }, head: { delay: 0.2, span: 0.8, ease: 'out' }, fletch: { delay: 0.2, span: 0.8, ease: 'out' },
      string: { delay: 0.3, span: 0.7, ease: 'inOut' },
    },
  },
}));
