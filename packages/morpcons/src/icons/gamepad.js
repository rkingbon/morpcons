/** @mc-source  Gamepad: disconnected ↔ connected — the pad gives a short rumble, the center LED lights and signal arcs rise above it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line } from '../shapes.js';

const body =
  'M 7 7 L 17 7 C 19.3 7 20.6 8.6 21 11 L 21.5 15.2 C 21.8 17.3 20.6 18.5 19.1 18.5 C 18 18.5 17.2 17.8 16.6 16.8 L 15.8 15.5 L 8.2 15.5 L 7.4 16.8 C 6.8 17.8 6 18.5 4.9 18.5 C 3.4 18.5 2.2 17.3 2.5 15.2 L 3 11 C 3.4 8.6 4.7 7 7 7 Z';
const rumble = { shake: 0.6, span: 1 };
const ALL = ['body', 'dpadH', 'dpadV', 'btnA', 'btnB'];

export default registerMorpCon(defineMorpCon({
  name: 'gamepad',
  title: 'Gamepad',
  category: 'games',
  tier: 'free',
  tags: ['gamepad', 'controller', 'console', 'gaming', 'play'],
  states: ['disconnected', 'connected'],
  duration: 560,
  parts: {
    body: { d: body, y: 1.5 },
    dpadH: { d: line(6, 12.7, 9, 12.7) },
    dpadV: { d: line(7.5, 11.2, 7.5, 14.2) },
    btnA: { d: circle(16.2, 13.7, 0.9), fill: 1 },
    btnB: { d: circle(18.2, 11.7, 0.9), fill: 1 },
    led: { d: circle(12, 12.5, 0.9), opacity: 0.35, connected: { opacity: 1, fill: 1, d: circle(12, 12.5, 1.1) } },
    sigIn: { d: arc(12, 10.5, 5, 245, 295), draw: 0, connected: { draw: 1 } },
    sigOut: { d: arc(12, 10.5, 8, 248, 292), draw: 0, connected: { draw: 1 } },
  },
  transitions: {
    'disconnected>connected': {
      ...Object.fromEntries(ALL.map((k) => [k, rumble])),
      led: { ...rumble, pop: 0.4 },
      sigIn: { delay: 0.3, span: 0.4, ease: 'out' },
      sigOut: { delay: 0.5, span: 0.4, ease: 'out' },
    },
    'connected>disconnected': {
      sigOut: { span: 0.35 }, sigIn: { delay: 0.15, span: 0.35 }, led: { delay: 0.35, span: 0.65 },
    },
  },
  loops: {
    connected: (t) => {
      const k = 0.5 + 0.5 * Math.sin(t / 260);
      return { sigIn: { opacity: 0.6 + 0.4 * (1 - k) }, sigOut: { opacity: 0.6 + 0.4 * k } };
    },
  },
}));
