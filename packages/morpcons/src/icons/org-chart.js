/** @mc-source  Org Chart: collapsed ↔ expanded — the top box lifts and its connector branches out, sprouting two more child boxes beside the first. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const kid = (x) => rect(x - 2.75, 15.5, 5.5, 5, 1.3);
const grow = (x) => ({ d: kid(12), opacity: 0, expanded: { d: kid(x), opacity: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'org-chart',
  title: 'Org Chart',
  category: 'people',
  tier: 'free',
  tags: ['org chart', 'hierarchy', 'organization', 'structure', 'team tree', 'reporting'],
  states: ['collapsed', 'expanded'],
  duration: 700,
  parts: {
    top: { d: rect(7.75, 3, 8.5, 6.5, 1.6), expanded: { d: rect(8.75, 2.5, 6.5, 5, 1.3) } },
    stem: { d: line(12, 9.5, 12, 15.5), expanded: { d: line(12, 7.5, 12, 15.5) } },
    bar: { d: poly([4.5, 15.5], [4.5, 11.5], [19.5, 11.5], [19.5, 15.5]), draw: 0, opacity: 0, expanded: { draw: 1, opacity: 1 } },
    left: grow(4.5),
    mid: { d: kid(12) },
    right: grow(19.5),
  },
  timing: {
    top: { span: 0.4, ease: 'inOut' },
    stem: { span: 0.4, ease: 'inOut' },
    bar: { delay: 0.45, span: 0.3, ease: 'out' },
    mid: { delay: 0.45, span: 0.4, pop: 0.15 },
    left: { delay: 0.6, span: 0.4, ease: 'outBack' },
    right: { delay: 0.6, span: 0.4, ease: 'outBack' },
  },
  transitions: {
    'expanded>collapsed': {
      left: { delay: 0, span: 0.35, ease: 'in' }, right: { delay: 0, span: 0.35, ease: 'in' }, 
      bar: { delay: 0.2, span: 0.3 }, stem: { delay: 0.5, span: 0.5 }, top: { delay: 0.5, span: 0.5, ease: 'outBack' },
    },
  },
}));
