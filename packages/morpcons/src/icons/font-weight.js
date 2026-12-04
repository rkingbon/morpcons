/** @mc-source  Font Weight: light → regular → bold — the A thickens in steps (a second stroke joins each leg) while a 3-step weight indicator fills up. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

// indicator bar: active = long and solid, inactive = short and faint
const bar = (y, level, own) => {
  const on = { d: line(16.5, y, 21.5, y), opacity: 1 };
  const off = { d: line(19.5, y, 21.5, y), opacity: 0.4 };
  const at = (s) => (s === own ? on : off);
  return { ...at('light'), regular: at('regular'), bold: at('bold') };
};

export default registerMorpCon(defineMorpCon({
  name: 'font-weight',
  title: 'Font Weight',
  category: 'type',
  tier: 'paid',
  tags: ['font weight', 'thin', 'regular', 'bold', 'variable font', 'typography'],
  states: ['light', 'regular', 'bold'],
  duration: 480,
  parts: {
    legL: { d: line(5.5, 19, 9, 5), opacity: 0.55, regular: { opacity: 1 }, bold: { opacity: 1 } },
    legR: { d: line(9, 5, 12.5, 19), opacity: 0.55, regular: { opacity: 1 }, bold: { opacity: 1 } },
    bar: { d: line(6.8, 14, 11.2, 14), opacity: 0.55, regular: { opacity: 1 }, bold: { opacity: 1 } },
    // the second strokes that make it bold
    legL2: { d: line(5.5, 19, 9, 5), x: 0, draw: 0, bold: { draw: 1, x: -2 } },
    legR2: { d: line(9, 5, 12.5, 19), x: 0, draw: 0, bold: { draw: 1, x: 2 } },
    bar2: { d: line(6.2, 16.5, 11.8, 16.5), draw: 0, bold: { draw: 1 } },
    w1: { ...bar(6.5, 0, 'light') },
    w2: { ...bar(12, 0, 'regular') },
    w3: { ...bar(17.5, 0, 'bold') },
  },
  timing: {
    legL2: { delay: 0.2, span: 0.8 }, legR2: { delay: 0.2, span: 0.8 }, bar2: { delay: 0.2, span: 0.8 },
  },
  transitions: {
    'light>regular': { legL: { span: 0.8 }, legR: { span: 0.8 }, bar: { span: 0.8 } },
    'regular>bold': { legL2: { delay: 0.1, span: 0.9 }, legR2: { delay: 0.1, span: 0.9 }, bar2: { delay: 0.25, span: 0.75 } },
    'bold>regular': { legL2: { span: 0.7 }, legR2: { span: 0.7 }, bar2: { span: 0.7 } },
    'regular>light': { legL: { span: 0.8 }, legR: { span: 0.8 }, bar: { span: 0.8 } },
    'light>bold': { legL2: { delay: 0.2, span: 0.8 }, legR2: { delay: 0.2, span: 0.8 }, bar2: { delay: 0.3, span: 0.7 } },
    'bold>light': { legL2: { span: 0.7 }, legR2: { span: 0.7 }, bar2: { span: 0.7 }, legL: { delay: 0.3, span: 0.7 }, legR: { delay: 0.3, span: 0.7 }, bar: { delay: 0.3, span: 0.7 } },
  },
}));
