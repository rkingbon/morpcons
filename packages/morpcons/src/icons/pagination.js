/** @mc-source  Pagination: previous ↔ next — between two chevrons the active page dot slides one place to the right. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

const dots = [8.5, 12, 15.5].map((x) => `M ${x} 12 L ${x} 12`).join(' ');

export default registerMorpCon(defineMorpCon({
  name: 'pagination',
  title: 'Pagination',
  category: 'layout',
  tier: 'paid',
  tags: ['pagination', 'pages', 'next', 'previous', 'paging', 'dots'],
  states: ['previous', 'next'],
  duration: 520,
  parts: {
    prev: { d: poly([4.5, 9], [2, 12], [4.5, 15]) },
    dots: { d: dots, opacity: 0.45 },
    active: { d: circle(8.5, 12, 1.6), fill: 1, origin: [8.5, 12], next: { d: circle(12, 12, 1.6) } },
    next: { d: poly([19.5, 9], [22, 12], [19.5, 15]) },
  },
  transitions: {
    'previous>next': { active: { span: 1, ease: 'outBack' }, next: { span: 0.6, ease: 'out', pop: 0.25 } },
    'next>previous': { active: { span: 1, ease: 'outBack' }, prev: { span: 0.6, ease: 'out', pop: 0.25 } },
  },
}));
