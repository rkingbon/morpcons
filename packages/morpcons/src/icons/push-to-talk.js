/** @mc-source  Push to Talk: idle ↔ talking — the walkie-talkie's side key presses in and sound arcs break from its antenna and pulse. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'push-to-talk',
  title: 'Push to Talk',
  category: 'messaging',
  tier: 'paid',
  tags: ['push to talk', 'ptt', 'hold to talk', 'voice', 'chat', 'radio'],
  states: ['idle', 'talking'],
  duration: 520,
  parts: {
    body: { d: rect(5, 8, 11, 14, 2.5), origin: [10.5, 15] },
    antenna: { d: line(8, 8, 8, 2.5), origin: [10.5, 15] },
    grille1: { d: line(8.5, 12.5, 12.5, 12.5), origin: [10.5, 15] },
    grille2: { d: line(8.5, 16, 12.5, 16), origin: [10.5, 15] },
    key: { d: line(2.5, 11, 2.5, 15), talking: { x: 0.5, d: line(2.5, 11.5, 2.5, 14.5) } },
    near: { d: arc(14, 9, 4.5, -65, -20), draw: 0, talking: { draw: 1 } },
    far: { d: arc(14, 9, 7.5, -65, -20), draw: 0, talking: { draw: 1 } },
  },
  transitions: {
    'idle>talking': {
      key: { span: 0.3, ease: 'out' },
      body: { pop: 0.04 },
      near: { delay: 0.25, span: 0.45, ease: 'out' },
      far: { delay: 0.4, span: 0.6, ease: 'out' },
    },
    'talking>idle': { far: { span: 0.35 }, near: { span: 0.35 }, key: { delay: 0.3, span: 0.5, ease: 'outBack' } },
  },
  loops: {
    talking: (t) => ({
      near: { opacity: 0.6 + 0.4 * Math.cos(t / 200) },
      far: { opacity: 0.6 + 0.4 * Math.cos(t / 200 - 1.1) },
    }),
  },
}));
