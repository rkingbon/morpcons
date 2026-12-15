/** @mc-source  Chisel: idle ↔ carving — the chisel taps down into the wood again and again while chips fly off its edge. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

// Drawn upright (handle on top, bevelled blade below), then tilted 45° around C.
const C = [12, 12];
const handle = rect(9.75, 1.5, 4.5, 9, 2);
const ferrule = line(10.5, 12, 13.5, 12);
const blade = 'M 10.75 13.5 L 13.25 13.5 L 13.25 20.5 L 10.75 22.5 Z';
const tilt = (d) => ({ d, origin: C, rotate: 45, x: 0.5, y: -0.5, carving: { x: 1.5, y: 0.5 } });
// chips burst from the blade tip (near 5, 19 in the carving pose)
const chip = (x0, y0, x1, y1, r) => ({ d: circle(x0, y0, 0.01), fill: 1, opacity: 0, carving: { d: circle(x1, y1, r), opacity: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'chisel',
  title: 'Chisel',
  category: 'workshop',
  tier: 'paid',
  tags: ['chisel', 'carve', 'wood', 'craft'],
  states: ['idle', 'carving'],
  duration: 480,
  parts: {
    surface: { d: line(6, 20.5, 6, 20.5), opacity: 0, carving: { d: line(3, 20.5, 13, 20.5), opacity: 1 } },
    handle: tilt(handle),
    ferrule: tilt(ferrule),
    blade: tilt(blade),
    c1: chip(6, 19, 3.5, 15.5, 0.7),
    c2: chip(6, 19, 10, 18, 0.6),
    c3: chip(6, 19, 5.5, 13, 0.5),
  },
  loops: {
    carving: (t) => {
      const p = (t / 420) % 1;
      const tap = p < 0.25 ? -Math.sin((p / 0.25) * Math.PI) : 0; // a quick tap back up, then rest
      const fly = (q) => ({ x: 1.2 * q, y: -0.8 * q, opacity: 1 - q });
      return {
        handle: { x: -0.7 * tap, y: 0.7 * tap },
        ferrule: { x: -0.7 * tap, y: 0.7 * tap },
        blade: { x: -0.7 * tap, y: 0.7 * tap },
        c1: fly(p),
        c2: fly((p + 0.33) % 1),
        c3: fly((p + 0.66) % 1),
      };
    },
  },
  transitions: {
    'idle>carving': {
      surface: { span: 0.5, ease: 'out' },
      handle: { span: 0.5, ease: 'in' },
      ferrule: { span: 0.5, ease: 'in' },
      blade: { span: 0.5, ease: 'in' },
      c1: { delay: 0.45, span: 0.55, ease: 'out' },
      c2: { delay: 0.5, span: 0.5, ease: 'out' },
      c3: { delay: 0.55, span: 0.45, ease: 'out' },
    },
    'carving>idle': {
      c1: { span: 0.3 },
      c2: { span: 0.3 },
      c3: { span: 0.3 },
      handle: { span: 0.7, ease: 'outBack' },
      ferrule: { span: 0.7, ease: 'outBack' },
      blade: { span: 0.7, ease: 'outBack' },
      surface: { delay: 0.4, span: 0.6 },
    },
  },
}));
