/** @mc-source  Minimize: normal ↔ minimized — the window frame shrinks down into a short bar at the bottom edge, leaving a faint outline where it was. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'minimize',
  title: 'Minimize',
  category: 'layout',
  tier: 'paid',
  tags: ['minimize', 'window', 'collapse', 'hide', 'shrink', 'dock'],
  states: ['normal', 'minimized'],
  duration: 600,
  parts: {
    win: { d: rect(3, 4, 18, 16, 2), minimized: { d: rect(6, 18, 12, 3, 1.5) } },
    bar: { d: line(3, 8.5, 21, 8.5), minimized: { d: line(6, 19.5, 18, 19.5), opacity: 0 } },
    ghost: { d: rect(3, 4, 18, 16, 2), opacity: 0, minimized: { opacity: 0.3 } },
  },
  timing: { win: { span: 0.8, ease: 'inOut' }, bar: { span: 0.6 }, ghost: { delay: 0.3, span: 0.7, ease: 'out' } },
  transitions: { 'minimized>normal': { ghost: { delay: 0, span: 0.4, ease: 'inOut' }, win: { delay: 0.2, span: 0.8 }, bar: { delay: 0.3, span: 0.7 } } },
}));
