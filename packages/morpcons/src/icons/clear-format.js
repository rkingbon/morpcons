/** @mc-source  Clear Formatting: idle ↔ cleared — a slash draws through the bold T, knocking a gap in it, and the T thins to a plain stroke. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

const BOLD = polygon([5, 4], [19, 4], [19, 7.5], [14, 7.5], [14, 20], [10, 20], [10, 7.5], [5, 7.5]);
const THIN = polygon([5, 4], [19, 4], [19, 4], [12, 4], [12, 20], [12, 20], [12, 4], [5, 4]);
const SLASH = line(4, 3, 20, 21);

export default registerMorpCon(defineMorpCon({
  name: 'clear-format',
  title: 'Clear Formatting',
  category: 'text',
  tier: 'paid',
  tags: ['clear formatting', 'remove format', 'plain text', 'reset', 'clean', 'text'],
  states: ['idle', 'cleared'],
  duration: 620,
  parts: {
    m: { role: 'mask', d: SLASH, maskWidth: 2.6, draw: 0, cleared: { draw: 1 } },
    t: { d: BOLD, fill: 1, mask: 'm', cleared: { d: THIN } },
    slash: { d: SLASH, draw: 0, cleared: { draw: 1 } },
  },
  transitions: {
    'idle>cleared': {
      m: { span: 0.5, ease: 'out' },
      slash: { span: 0.5, ease: 'out' },
      t: { delay: 0.4, span: 0.6, ease: 'outBack' },
    },
    'cleared>idle': {
      t: { span: 0.5 },
      m: { delay: 0.4, span: 0.6, ease: 'in' },
      slash: { delay: 0.4, span: 0.6, ease: 'in' },
    },
  },
}));
