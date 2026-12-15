/** @mc-source  Walkie-Talkie: idle ↔ talking — the front talk button presses in and lights, the display lights, and arcs spread from the antenna tip. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line, rect } from '../shapes.js';

const tip = [13.5, 6];

export default registerMorpCon(defineMorpCon({
  name: 'walkie-talkie',
  title: 'Walkie-Talkie',
  category: 'hardware',
  tier: 'paid',
  tags: ['walkie-talkie', 'radio', 'push to talk', 'ptt', 'intercom', 'handheld'],
  states: ['idle', 'talking'],
  duration: 520,
  parts: {
    body: { d: rect(5, 9.5, 11, 12, 2.5), origin: [10.5, 15.5] },
    antenna: { d: line(13, 9.5, 13, 3) },
    screen: { d: rect(8, 12.5, 5, 2.5, 0.75), talking: { fill: 1 } },
    button: { d: circle(10.5, 18.5, 1.25), origin: [10.5, 18.5], talking: { fill: 1, scale: 0.8 } },
    near: { d: arc(tip[0], tip[1], 3.5, -40, 40), origin: tip, draw: 0, opacity: 0, talking: { draw: 1, opacity: 1 } },
    far: { d: arc(tip[0], tip[1], 7, -30, 30), origin: tip, draw: 0, opacity: 0, talking: { draw: 1, opacity: 1 } },
  },
  transitions: {
    'idle>talking': {
      button: { span: 0.3, ease: 'out' },
      body: { pop: 0.04 },
      screen: { delay: 0.15, span: 0.4 },
      near: { delay: 0.3, span: 0.4, ease: 'out' },
      far: { delay: 0.45, span: 0.55, ease: 'out' },
    },
    'talking>idle': { far: { span: 0.35 }, near: { span: 0.35 }, screen: { span: 0.5 }, button: { delay: 0.3, span: 0.5, ease: 'outBack' } },
  },
  loops: {
    talking: (t) => ({
      near: { opacity: 0.6 + 0.4 * Math.cos(t / 190) },
      far: { opacity: 0.6 + 0.4 * Math.cos(t / 190 - 1.1) },
    }),
  },
}));
