/** @mc-source  Online Class: idle ↔ live — the mortarboard on the laptop screen slides aside and a live dot pops in and pulses. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polygon, rect } from '../shapes.js';

const cap = { origin: [12, 9.5], live: { x: -2 } };

export default registerMorpCon(defineMorpCon({
  name: 'online-class',
  title: 'Online Class',
  category: 'learning',
  tier: 'paid',
  tags: ['online class', 'e-learning', 'webinar', 'remote learning', 'virtual classroom'],
  states: ['idle', 'live'],
  duration: 520,
  parts: {
    screen: { d: rect(3, 3, 18, 13, 2) },
    base: { d: line(2, 20, 22, 20) },
    board: { d: polygon([7.5, 8.5], [12, 6.2], [16.5, 8.5], [12, 10.8]), ...cap },
    skull: { d: 'M 9.2 9.6 L 9.2 11 C 9.2 11.8 10.5 12.5 12 12.5 C 13.5 12.5 14.8 11.8 14.8 11 L 14.8 9.6', ...cap },
    dot: { d: circle(17.2, 7, 1.1), fill: 1, origin: [17.2, 7], scale: 0, opacity: 0, live: { scale: 1, opacity: 1 } },
  },
  loops: {
    live: (t) => ({ dot: { scale: 1 + 0.18 * Math.sin(t * 0.006), opacity: 0.8 + 0.2 * Math.cos(t * 0.006) } }),
  },
  transitions: {
    'idle>live': {
      board: { span: 0.6, ease: 'outBack' },
      skull: { span: 0.6, ease: 'outBack' },
      dot: { delay: 0.45, span: 0.55, ease: 'outBack', pop: 0.25 },
    },
    'live>idle': {
      dot: { span: 0.4 },
      board: { delay: 0.25, span: 0.75 },
      skull: { delay: 0.25, span: 0.75 },
    },
  },
}));
