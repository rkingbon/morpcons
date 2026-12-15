/** @mc-source  Intercom: idle ↔ buzzing — the wall unit jolts, its call button lights up and the speaker grille pulses. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'intercom',
  title: 'Intercom',
  category: 'messaging',
  tier: 'paid',
  tags: ['intercom', 'buzzer', 'entry phone', 'door phone', 'building', 'call'],
  states: ['idle', 'buzzing'],
  duration: 520,
  parts: {
    unit: { d: rect(5, 2, 14, 20, 3), origin: [12, 22] },
    grille1: { d: line(9, 6.5, 15, 6.5), origin: [12, 22] },
    grille2: { d: line(9, 10, 15, 10), origin: [12, 22] },
    button: { d: circle(12, 16, 2.5), origin: [12, 16], buzzing: { fill: 1 } },
  },
  transitions: {
    'idle>buzzing': {
      unit: { wiggle: 5 }, grille1: { wiggle: 5 }, grille2: { wiggle: 5 },
      button: { delay: 0.2, span: 0.6, ease: 'out' },
    },
    'buzzing>idle': { button: { span: 0.5 } },
  },
  loops: {
    buzzing: (t) => ({
      grille1: { opacity: 0.55 + 0.45 * Math.cos(t / 180) },
      grille2: { opacity: 0.55 + 0.45 * Math.cos(t / 180 - 1.2) },
      button: { scale: 1 + 0.06 * Math.max(0, Math.sin(t / 180)) },
    }),
  },
}));
