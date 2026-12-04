/** @mc-source  Slash Command: idle ↔ open — the input field lifts up and a small menu drops out below it, first item highlighted. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'slash-command',
  title: 'Slash Command',
  category: 'type',
  tier: 'paid',
  tags: ['slash command', 'commands', 'menu', 'shortcut', 'insert', 'editor'],
  states: ['idle', 'open'],
  duration: 540,
  parts: {
    field: { d: rect(2.5, 7.5, 19, 9, 3), open: { d: rect(2.5, 2.5, 19, 7, 3) } },
    slash: { d: line(6.5, 13, 8.5, 9.5), open: { d: line(6.5, 8, 8.5, 5) } },
    panel: { d: rect(2.5, 12.5, 19, 0, 0), opacity: 0, open: { d: rect(2.5, 12.5, 19, 9, 2.5), opacity: 1 } },
    dot: { d: circle(6.5, 16, 1), fill: 1, scale: 0, origin: [6.5, 16], open: { scale: 1 } },
    item1: { d: line(10.5, 16, 17.5, 16), draw: 0, open: { draw: 1 } },
    item2: { d: line(6, 19.2, 14, 19.2), draw: 0, open: { draw: 1 } },
  },
  transitions: {
    'idle>open': {
      field: { span: 0.6, ease: 'inOut' },
      slash: { span: 0.6, ease: 'inOut' },
      panel: { delay: 0.3, span: 0.6, ease: 'outBack' },
      dot: { delay: 0.6, span: 0.4, ease: 'outBack' },
      item1: { delay: 0.6, span: 0.4 },
      item2: { delay: 0.7, span: 0.3 },
    },
    'open>idle': {
      item2: { span: 0.3 },
      item1: { span: 0.3 },
      dot: { span: 0.3 },
      panel: { delay: 0.1, span: 0.5, ease: 'inOut' },
      field: { delay: 0.3, span: 0.7, ease: 'inOut' },
      slash: { delay: 0.3, span: 0.7, ease: 'inOut' },
    },
  },
}));
