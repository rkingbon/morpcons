/** @mc-source  Smoke Detector: idle ↔ alarm — the centre light flashes on and two alarm arcs pulse out beneath the disc. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'smoke-detector',
  title: 'Smoke Detector',
  category: 'household',
  tier: 'paid',
  tags: ['smoke', 'detector', 'alarm', 'fire', 'safety'],
  states: ['idle', 'alarm'],
  duration: 520,
  parts: {
    disc: { d: circle(12, 9, 6.5) },
    vent: { d: circle(12, 9, 3) },
    light: { d: circle(12, 9, 0.9), origin: [12, 9], fill: 1, opacity: 0.35, alarm: { opacity: 1 } },
    a1: { d: arc(12, 9, 9.3, 60, 120), draw: 0, opacity: 0, alarm: { draw: 1, opacity: 1 } },
    a2: { d: arc(12, 9, 12.2, 66, 114), draw: 0, opacity: 0, alarm: { draw: 1, opacity: 1 } },
  },
  loops: {
    alarm: (t) => {
      const on = Math.sin(t / 160) > 0 ? 1 : 0.35;
      return {
        light: { opacity: on },
        a1: { opacity: 0.6 + 0.4 * Math.cos(t / 200) },
        a2: { opacity: 0.6 + 0.4 * Math.cos(t / 200 - 1.2) },
      };
    },
  },
  transitions: {
    'idle>alarm': {
      light: { span: 0.3, pop: 0.6 },
      vent: { delay: 0.05, span: 0.4, shake: 0.6 },
      disc: { delay: 0.05, span: 0.4, shake: 0.6 },
      a1: { delay: 0.25, span: 0.5, ease: 'out' },
      a2: { delay: 0.4, span: 0.6, ease: 'out' },
    },
    'alarm>idle': { a2: { span: 0.4 }, a1: { delay: 0.1, span: 0.4 }, light: { delay: 0.4, span: 0.6 } },
  },
}));
