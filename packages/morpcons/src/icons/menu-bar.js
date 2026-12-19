/** @mc-source  Menu Bar: closed ↔ open — in a top bar of three labels, the first one lights up and its menu drops down beneath it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const drop = { origin: [7, 11], opacity: 0, scale: 0.4, open: { opacity: 1, scale: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'menu-bar',
  title: 'Menu Bar',
  category: 'layout',
  tier: 'paid',
  tags: ['menu bar', 'menubar', 'top menu', 'app menu', 'desktop', 'navigation'],
  states: ['closed', 'open'],
  duration: 620,
  parts: {
    strip: { d: rect(2.5, 3, 19, 7, 2) },
    lm: { role: 'mask', d: line(6, 6.5, 8, 6.5), maskWidth: 1.3 },
    hl: { d: rect(7, 6.5, 0, 0, 0), fill: 1, opacity: 0, mask: 'lm', open: { d: rect(5, 5.5, 4, 2, 1), opacity: 1 } },
    l0: { d: line(6, 6.5, 8, 6.5), open: { opacity: 0 } },
    l1: { d: line(11, 6.5, 13, 6.5) },
    l2: { d: line(16, 6.5, 18, 6.5) },
    menu: { d: rect(4, 12.5, 10, 8.5, 2), ...drop },
    m0: { d: line(6.75, 15.5, 11.25, 15.5), ...drop },
    m1: { d: line(6.75, 18, 9.5, 18), ...drop },
  },
  timing: {
    hl: { span: 0.4, ease: 'out' },
    l0: { span: 0.3 },
    menu: { delay: 0.25, span: 0.55, ease: 'outBack' },
    m0: { delay: 0.35, span: 0.5, ease: 'outBack' },
    m1: { delay: 0.4, span: 0.5, ease: 'outBack' },
  },
  transitions: {
    'open>closed': {
      menu: { delay: 0, span: 0.35, ease: 'in' }, m0: { delay: 0, span: 0.3, ease: 'in' }, m1: { delay: 0, span: 0.3, ease: 'in' },
      hl: { delay: 0.3, span: 0.4 }, l0: { delay: 0.4, span: 0.4 },
    },
  },
}));
