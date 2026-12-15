/** @mc-source  Router: off ↔ on — the front lights come on and a signal arc rises between the antennas. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line, rect } from '../shapes.js';

const C = [12, 11];
const LIGHT_OFF = 0.3;

export default registerMorpCon(defineMorpCon({
  name: 'router',
  title: 'Router',
  category: 'networks',
  tier: 'free',
  tags: ['router', 'wifi', 'modem', 'home network', 'access point', 'internet'],
  states: ['off', 'on'],
  duration: 520,
  parts: {
    box: { d: rect(3, 13.5, 18, 7, 2) },
    antL: { d: line(5.5, 13.5, 5.5, 5) },
    antR: { d: line(18.5, 13.5, 18.5, 5) },
    l1: { d: circle(7, 17, 0.6), fill: 1, origin: [7, 17], opacity: LIGHT_OFF, on: { opacity: 1 } },
    l2: { d: circle(10.5, 17, 0.6), fill: 1, origin: [10.5, 17], opacity: LIGHT_OFF, on: { opacity: 1 } },
    l3: { d: circle(14, 17, 0.6), fill: 1, origin: [14, 17], opacity: LIGHT_OFF, on: { opacity: 1 } },
    a1: { d: arc(C[0], C[1], 2.5, 225, 315), origin: C, draw: 0, on: { draw: 1 } },
    a2: { d: arc(C[0], C[1], 5.5, 228, 312), origin: C, draw: 0, on: { draw: 1 } },
  },
  loops: {
    // lights flicker like traffic
    on: (t) => ({
      l1: { opacity: 1 - 0.6 * Math.max(0, Math.sin(t / 170)) ** 8 },
      l2: { opacity: 1 - 0.6 * Math.max(0, Math.sin(t / 230 + 1.3)) ** 8 },
      l3: { opacity: 1 - 0.6 * Math.max(0, Math.sin(t / 290 + 2.1)) ** 8 },
    }),
  },
  transitions: {
    'off>on': {
      l1: { span: 0.3, pop: 0.3 },
      l2: { delay: 0.12, span: 0.3, pop: 0.3 },
      l3: { delay: 0.24, span: 0.3, pop: 0.3 },
      a1: { delay: 0.4, span: 0.35, ease: 'out' },
      a2: { delay: 0.55, span: 0.45, ease: 'out' },
    },
    'on>off': { a2: { span: 0.45 }, a1: { delay: 0.15, span: 0.45 }, l1: { delay: 0.4, span: 0.4 }, l2: { delay: 0.45, span: 0.4 }, l3: { delay: 0.5, span: 0.4 } },
  },
}));
