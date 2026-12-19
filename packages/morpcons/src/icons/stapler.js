/** @mc-source  Stapler: open ↔ stapled — the arm presses down on the pages and a staple mark appears. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const HINGE = [19.5, 11.5];

export default registerMorpCon(defineMorpCon({
  name: 'stapler',
  title: 'Stapler',
  category: 'documents',
  tier: 'paid',
  tags: ['stapler', 'staple', 'office', 'bind', 'fasten'],
  states: ['open', 'stapled'],
  duration: 460,
  parts: {
    base: { d: rect(3, 18.5, 18, 3, 1.5) },
    post: { d: line(19.5, 12, 19.5, 18.5) },
    pages: { d: line(2, 15.5, 11, 15.5) },
    arm: { d: rect(3.5, 9.5, 17.5, 3.5, 1.75), origin: HINGE, rotate: -22, stapled: { rotate: 0 } },
    staple: { d: poly([4.5, 17.5], [4.5, 15.5], [8, 15.5], [8, 17.5]), opacity: 0, stapled: { opacity: 1 } },
  },
  transitions: {
    'open>stapled': { arm: { span: 0.45, ease: 'in' }, staple: { delay: 0.4, span: 0.3, flash: 0.5 } },
    'stapled>open': { staple: { span: 0.3 }, arm: { delay: 0.2, span: 0.8, ease: 'outBack' } },
  },
}));
