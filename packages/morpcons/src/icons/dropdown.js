/** @mc-source  Dropdown: closed ↔ open — the select box rises, its chevron flips and a short option list drops out below. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const box = (y) => rect(3, y, 18, 6, 2);
const chev = (y, up) => (up ? poly([15.5, y + 0.9], [17, y - 0.9], [18.5, y + 0.9]) : poly([15.5, y - 0.9], [17, y + 0.9], [18.5, y - 0.9]));
const drop = { origin: [12, 10], opacity: 0, y: -4, scale: 0.9, open: { opacity: 1, y: 0, scale: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'dropdown',
  title: 'Dropdown',
  category: 'layout',
  tier: 'free',
  tags: ['dropdown', 'select', 'menu', 'picker', 'options', 'combobox'],
  states: ['closed', 'open'],
  duration: 520,
  parts: {
    box: { d: box(9), open: { d: box(3) } },
    label: { d: line(6.5, 12, 10.5, 12), open: { d: line(6.5, 6, 10.5, 6) } },
    chev: { d: chev(12, false), open: { d: chev(6, true) } },
    list: { d: rect(3, 11.5, 18, 9.5, 2), ...drop },
    items: { d: 'M 6.5 14.75 L 17.5 14.75 M 6.5 17.75 L 13.5 17.75', ...drop },
  },
  timing: {
    chev: { span: 0.8, ease: 'outBack' },
    list: { delay: 0.25, span: 0.75, ease: 'out' },
    items: { delay: 0.35, span: 0.65, ease: 'out' },
  },
  transitions: { 'open>closed': { list: { delay: 0, span: 0.5 }, items: { delay: 0, span: 0.4 }, box: { delay: 0.3, span: 0.7 }, label: { delay: 0.3, span: 0.7 }, chev: { delay: 0.3, span: 0.7 } } },
}));
