/** @mc-source  Command Palette: closed ↔ open — the command input box with its prompt chevron rises and unfolds downward into a panel listing results, the first one highlighted. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

// Prompt chevron (›) centred at (cx, cy).
const prompt = (cx, cy) => poly([cx - 1, cy - 2], [cx + 1, cy], [cx - 1, cy + 2]);

export default registerMorpCon(defineMorpCon({
  name: 'command-palette',
  title: 'Command Palette',
  category: 'layout',
  tier: 'paid',
  tags: ['command palette', 'quick open', 'search', 'shortcut', 'spotlight', 'actions'],
  states: ['closed', 'open'],
  duration: 580,
  parts: {
    box: { d: rect(3, 8, 18, 8, 2.5), open: { d: rect(3, 3, 18, 18, 2.5) } },
    glyph: { d: prompt(7, 12), open: { d: prompt(7, 7) } },
    text: { d: line(12, 12, 17.5, 12), open: { d: line(12, 7, 17.5, 7) } },
    divider: { d: line(3, 11, 21, 11), draw: 0, open: { draw: 1 } },
    hit: { d: circle(7, 14.5, 1), fill: 1, scale: 0, origin: [7, 14.5], open: { scale: 1 } },
    results: { d: `${line(10, 14.5, 17, 14.5)} ${line(7, 18, 15, 18)}`, draw: 0, open: { draw: 1 } },
  },
  transitions: {
    'closed>open': {
      box: { span: 0.6, ease: 'outBack' },
      glyph: { span: 0.6, ease: 'outBack' },
      text: { span: 0.6, ease: 'outBack' },
      divider: { delay: 0.35, span: 0.5 },
      hit: { delay: 0.55, span: 0.45, ease: 'outBack' },
      results: { delay: 0.55, span: 0.45 },
    },
    'open>closed': {
      results: { span: 0.35 },
      hit: { span: 0.35 },
      divider: { span: 0.4 },
      box: { delay: 0.3, span: 0.7 },
      glyph: { delay: 0.3, span: 0.7 },
      text: { delay: 0.3, span: 0.7 },
    },
  },
}));
