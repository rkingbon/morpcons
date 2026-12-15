/** @mc-source  Markdown: edit ↔ preview — the M and its down arrow sink away inside the box and formatted lines, heading first, draw in to replace them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const out = { opacity: 1, y: 0, scale: 1, preview: { opacity: 0, y: 2, scale: 0.7 } };

export default registerMorpCon(defineMorpCon({
  name: 'markdown',
  title: 'Markdown',
  category: 'text',
  tier: 'paid',
  tags: ['markdown', 'md', 'syntax', 'preview', 'writing', 'format'],
  states: ['edit', 'preview'],
  duration: 640,
  parts: {
    box: { d: rect(2, 4, 20, 16, 2.5) },
    m: { d: poly([6, 15.5], [6, 8.5], [9.25, 12], [12.5, 8.5], [12.5, 15.5]), origin: [9.25, 12], ...out },
    stem: { d: line(17, 8.5, 17, 15), origin: [17, 12], ...out },
    head: { d: poly([14.5, 13], [17, 15.5], [19.5, 13]), origin: [17, 12], ...out },
    h: { d: line(6, 8.5, 12.5, 8.5), draw: 0, preview: { draw: 1 } },
    p1: { d: line(6, 12, 18, 12), draw: 0, preview: { draw: 1 } },
    p2: { d: line(6, 15.5, 15, 15.5), draw: 0, preview: { draw: 1 } },
  },
  transitions: {
    'edit>preview': {
      m: { span: 0.45, ease: 'in' }, stem: { span: 0.45, ease: 'in' }, head: { span: 0.45, ease: 'in' },
      h: { delay: 0.35, span: 0.4, ease: 'out' },
      p1: { delay: 0.47, span: 0.4, ease: 'out' },
      p2: { delay: 0.6, span: 0.4, ease: 'out' },
    },
    'preview>edit': {
      h: { span: 0.35 }, p1: { span: 0.35 }, p2: { span: 0.35 },
      m: { delay: 0.3, span: 0.7, ease: 'outBack' },
      stem: { delay: 0.38, span: 0.62, ease: 'outBack' },
      head: { delay: 0.38, span: 0.62, ease: 'outBack' },
    },
  },
}));
