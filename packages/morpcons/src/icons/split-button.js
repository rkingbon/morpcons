/** @mc-source  Split Button: closed ↔ open — the button lifts, its chevron beside the divider flips, and a short menu drops below. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const lift = { y: 4.5, open: { y: 0 } };
const drop = { origin: [15.5, 13], opacity: 0, scale: 0.4, open: { opacity: 1, scale: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'split-button',
  title: 'Split Button',
  category: 'layout',
  tier: 'paid',
  tags: ['split button', 'button menu', 'more actions', 'dropdown button', 'options', 'action'],
  states: ['closed', 'open'],
  duration: 640,
  parts: {
    btn: { d: rect(2.5, 3.5, 19, 7, 2), ...lift },
    label: { d: line(6, 7, 11.5, 7), ...lift },
    div: { d: line(15, 3.5, 15, 10.5), ...lift },
    chev: { d: poly([16.8, 6.25], [18.25, 7.75], [19.7, 6.25]), open: { y: 0, d: poly([16.8, 7.75], [18.25, 6.25], [19.7, 7.75]) }, y: 4.5 },
    menu: { d: rect(9.5, 13, 12, 8, 2), ...drop },
    m0: { d: line(12.5, 15.75, 18.5, 15.75), ...drop },
    m1: { d: line(12.5, 18.25, 16.5, 18.25), ...drop },
  },
  timing: {
    btn: { span: 0.45 }, label: { span: 0.45 }, div: { span: 0.45 },
    chev: { span: 0.6, ease: 'outBack' },
    menu: { delay: 0.35, span: 0.5, ease: 'outBack' },
    m0: { delay: 0.45, span: 0.5, ease: 'outBack' },
    m1: { delay: 0.5, span: 0.5, ease: 'outBack' },
  },
  transitions: {
    'open>closed': {
      menu: { delay: 0, span: 0.35, ease: 'in' }, m0: { delay: 0, span: 0.3, ease: 'in' }, m1: { delay: 0, span: 0.3, ease: 'in' },
      btn: { delay: 0.35, span: 0.55 }, label: { delay: 0.35, span: 0.55 }, div: { delay: 0.35, span: 0.55 }, chev: { delay: 0.3, span: 0.6 },
    },
  },
}));
