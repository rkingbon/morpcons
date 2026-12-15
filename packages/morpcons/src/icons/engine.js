/** @mc-source  Engine: ok ↔ warning — the engine block tightens with a jolt and an exclamation mark pops in at its centre, blinking. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polygon } from '../shapes.js';

const O = [12.5, 14];
const tight = { origin: O, warning: { scale: 0.94 } };
const ENGINE = ['block', 'intake', 'mount', 'exhaust'];

export default registerMorpCon(defineMorpCon({
  name: 'engine',
  title: 'Engine',
  category: 'vehicles',
  tier: 'paid',
  tags: ['engine', 'check', 'motor', 'warning', 'service'],
  states: ['ok', 'warning'],
  duration: 520,
  parts: {
    block: { d: polygon([7, 9], [15, 9], [17, 11], [19, 11], [19, 17.5], [15.5, 17.5], [13.5, 19.5], [7, 19.5]), ...tight },
    intake: { d: 'M 10.5 9 L 10.5 6 M 8 6 L 13 6', ...tight },
    mount: { d: 'M 7 14 L 4 14 M 4 11.5 L 4 16.5', ...tight },
    exhaust: { d: 'M 19 14 L 21 14 M 21 12 L 21 16', ...tight },
    bang: { d: line(12.5, 11.5, 12.5, 14.5), origin: O, draw: 0, warning: { draw: 1 } },
    dot: { d: circle(12.5, 17.2, 0.3), origin: [12.5, 17.2], opacity: 0, scale: 0.3, warning: { opacity: 1, scale: 1 } },
  },
  loops: {
    warning: (t) => {
      const o = { opacity: 0.6 + 0.4 * Math.cos(t / 220) };
      return { bang: o, dot: o };
    },
  },
  transitions: {
    'ok>warning': {
      ...Object.fromEntries(ENGINE.map((k) => [k, { span: 0.6, ease: 'outBack', shake: 0.8 }])),
      bang: { delay: 0.35, span: 0.45, ease: 'out' }, dot: { delay: 0.65, span: 0.35, ease: 'outBack' },
    },
    'warning>ok': { bang: { span: 0.35 }, dot: { span: 0.35 } },
  },
}));
