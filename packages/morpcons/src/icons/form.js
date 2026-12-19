/** @mc-source  Form: empty ↔ filled — the input fields on the page fill one after another and the tick box checks. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const PAGE = 'M 14 3 L 7 3 A 2 2 0 0 0 5 5 L 5 19 A 2 2 0 0 0 7 21 L 17 21 A 2 2 0 0 0 19 19 L 19 8 Z';
const FOLD = 'M 14 3 L 14 6.5 A 1.5 1.5 0 0 0 15.5 8 L 19 8';

export default registerMorpCon(defineMorpCon({
  name: 'form',
  title: 'Form',
  category: 'documents',
  tier: 'paid',
  tags: ['form', 'fields', 'application', 'survey', 'fill in'],
  states: ['empty', 'filled'],
  duration: 760,
  parts: {
    page: { d: PAGE },
    fold: { d: FOLD },
    f1: { d: rect(8, 10, 8, 3.5, 1.2), filled: { fill: 1 } },
    box: { d: rect(8, 15.5, 3.5, 3.5, 1), origin: [9.75, 17.25], filled: { opacity: 0, scale: 0.5 } },
    tick: { d: poly([8, 17.2], [9.8, 19], [13, 15.6]), draw: 0, filled: { draw: 1 } },
    label: { d: line(14, 17.25, 16, 17.25) },
  },
  transitions: {
    'empty>filled': {
      f1: { span: 0.45, ease: 'out' }, box: { delay: 0.5, span: 0.25 },
      tick: { delay: 0.6, span: 0.4, ease: 'out', pop: 0.15 },
    },
  },
}));
