/** @mc-source  Sticky Keys: off ↔ on — the Shift key presses down and latches: its cap sinks and the arrow tucks up over a lock bar that draws in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon, rect } from '../shapes.js';

// shift arrow: tip y t, wing line y w, stem bottom y b, wing half width a, stem half width s
const shift = (t, w, b, a, s) => polygon([12, t], [12 + a, w], [12 + s, w], [12 + s, b], [12 - s, b], [12 - s, w], [12 - a, w]);

export default registerMorpCon(defineMorpCon({
  name: 'sticky-keys',
  title: 'Sticky Keys',
  category: 'inclusive',
  tier: 'paid',
  tags: ['sticky keys', 'modifier', 'keyboard', 'shift', 'motor', 'settings'],
  states: ['off', 'on'],
  duration: 520,
  parts: {
    cap: { d: rect(3, 3, 18, 18, 3.5), on: { d: rect(3, 4, 18, 17, 3.5) } },
    arrow: { d: shift(6.5, 12, 16.5, 5.5, 2.5), on: { d: shift(6.75, 11, 14, 4.5, 2) } },
    bar: { d: line(10, 17.5, 14, 17.5), draw: 0, opacity: 0, on: { draw: 1, opacity: 1 } },
  },
  transitions: {
    'off>on': {
      cap: { span: 0.45, ease: 'out' },
      arrow: { span: 0.45, ease: 'out' },
      bar: { delay: 0.3, span: 0.45, ease: 'out' },
    },
    'on>off': {
      bar: { span: 0.4, ease: 'in' },
      cap: { delay: 0.25, span: 0.75, ease: 'outBack' },
      arrow: { delay: 0.25, span: 0.75, ease: 'outBack' },
    },
  },
}));
