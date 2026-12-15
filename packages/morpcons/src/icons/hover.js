/** @mc-source  Hover: idle ↔ hovering — the card under the pointer lifts and a shadow appears beneath it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon, rect } from '../shapes.js';

const pointer = (x, y, L) => polygon([x, y], [x + L, y + L * 0.4], [x + L * 0.55, y + L * 0.55], [x + L * 0.4, y + L]);
const arrow = pointer(12.5, 11, 9);

export default registerMorpCon(defineMorpCon({
  name: 'hover',
  title: 'Hover',
  category: 'cursors',
  tier: 'paid',
  tags: ['hover', 'mouseover', 'highlight', 'preview', 'pointer', 'card'],
  states: ['idle', 'hovering'],
  duration: 520,
  parts: {
    cut: { role: 'mask', d: arrow, fill: 1, maskWidth: 2.6 },
    // the card moves by morphing its path so the pointer cut stays in place
    card: { d: rect(3, 5.5, 15, 10, 2), mask: 'cut', hovering: { d: rect(3, 3.5, 15, 10, 2) } },
    shadow: { d: line(5, 18, 11, 18), mask: 'cut', draw: 0, opacity: 0, hovering: { draw: 1, opacity: 1 } },
    pointer: { d: arrow, hovering: { fill: 1 } },
  },
  transitions: {
    'idle>hovering': {
      pointer: { span: 0.4 },
      card: { delay: 0.1, span: 0.7, ease: 'outBack' },
      shadow: { delay: 0.35, span: 0.65, ease: 'out' },
    },
    'hovering>idle': { shadow: { span: 0.4 }, card: { delay: 0.1, span: 0.7 }, pointer: { delay: 0.4, span: 0.6 } },
  },
}));
