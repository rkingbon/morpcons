/** @mc-source  HTML Tag: open ↔ closed — the angle brackets step apart and a slash draws in between to close the tag. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'html-tag',
  title: 'HTML Tag',
  category: 'developer',
  tier: 'paid',
  tags: ['html', 'tag', 'markup', 'xml', 'element', 'web'],
  states: ['open', 'closed'],
  duration: 480,
  parts: {
    left: { d: poly([7, 7], [2.5, 12], [7, 17]), x: 3, closed: { x: 0 } },
    right: { d: poly([17, 7], [21.5, 12], [17, 17]), x: -3, closed: { x: 0 } },
    slash: { d: line(14, 4.5, 10, 19.5), draw: 0, closed: { draw: 1 } },
  },
  transitions: {
    'open>closed': { left: { span: 0.55 }, right: { span: 0.55 }, slash: { delay: 0.35, span: 0.65, ease: 'out' } },
    'closed>open': { slash: { span: 0.45 }, left: { delay: 0.3, span: 0.7, ease: 'outBack' }, right: { delay: 0.3, span: 0.7, ease: 'outBack' } },
  },
}));
