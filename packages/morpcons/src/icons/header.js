/** @mc-source  Header: hidden ↔ shown — a top bar slides down into the page frame and pushes the content lines lower. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'header',
  title: 'Header',
  category: 'layout',
  tier: 'paid',
  tags: ['header', 'top bar', 'navbar', 'app bar', 'page', 'sticky'],
  states: ['hidden', 'shown'],
  duration: 560,
  parts: {
    frame: { d: rect(3, 4, 18, 16, 2) },
    bar: { d: rect(3, 4, 18, 0.01, 0), opacity: 0, fill: 0, shown: { d: rect(3, 4, 18, 5, 2), opacity: 1, fill: 1 } },
    l1: { d: line(7, 9, 17, 9), shown: { d: line(7, 13, 17, 13) } },
    l2: { d: line(7, 13, 14, 13), shown: { d: line(7, 16.5, 14, 16.5) } },
  },
  timing: {
    bar: { span: 0.6, ease: 'out' },
    l1: { delay: 0.1, span: 0.6, ease: 'outBack' },
    l2: { delay: 0.2, span: 0.6, ease: 'outBack' },
  },
}));
