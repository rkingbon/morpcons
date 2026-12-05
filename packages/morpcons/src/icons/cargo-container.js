/** @mc-source  Shipping Container: closed ↔ open — the two ribbed doors swing out toward the viewer, foreshortening, and the dark depth of the box appears. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'cargo-container',
  title: 'Shipping Container',
  category: 'shipping',
  tier: 'paid',
  tags: ['container', 'intermodal', 'freight', 'cargo', 'port'],
  states: ['closed', 'open'],
  duration: 620,
  parts: {
    frame: { d: rect(6, 5, 12, 15, 1) },
    depth: { d: rect(9.5, 8.5, 5, 8, 0.5), opacity: 0, scale: 0.6, open: { opacity: 1, scale: 1 } },
    doorL: { d: polygon([12, 5], [6, 5], [6, 20], [12, 20]), open: { d: polygon([6, 5], [2.5, 3], [2.5, 22], [6, 20]) } },
    doorR: { d: polygon([12, 5], [18, 5], [18, 20], [12, 20]), open: { d: polygon([18, 5], [21.5, 3], [21.5, 22], [18, 20]) } },
    barL: { d: line(9, 8, 9, 17), open: { d: line(4.25, 6.5, 4.25, 18.5), opacity: 0 } },
    barR: { d: line(15, 8, 15, 17), open: { d: line(19.75, 6.5, 19.75, 18.5), opacity: 0 } },
  },
  transitions: {
    'closed>open': {
      doorL: { span: 0.8, ease: 'outBack' }, doorR: { delay: 0.1, span: 0.8, ease: 'outBack' },
      barL: { span: 0.8, ease: 'outBack' }, barR: { delay: 0.1, span: 0.8, ease: 'outBack' },
      depth: { delay: 0.35, span: 0.65, ease: 'out' },
    },
    'open>closed': {
      depth: { span: 0.4 },
      doorL: { delay: 0.1, span: 0.75, ease: 'in' }, doorR: { delay: 0.1, span: 0.75, ease: 'in' },
      barL: { delay: 0.1, span: 0.75, ease: 'in' }, barR: { delay: 0.1, span: 0.75, ease: 'in' },
      frame: { delay: 0.85, span: 0.15, shake: 0.3 },
    },
  },
}));
