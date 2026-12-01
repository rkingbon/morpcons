/** @mc-source  Space Probe: idle ↔ transmitting — the dish turns toward the sky and signal arcs ripple out from it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, line, rect } from '../shapes.js';

const PIVOT = [11, 15];
const AIM = { origin: PIVOT, transmitting: { rotate: 40 } };
// rim center once the dish has turned (signal arcs radiate from here)
const FOCUS = [13.6, 11.9];
const wave = (r) => ({ d: arc(...FOCUS, r, -80, -20), draw: 0, opacity: 0, transmitting: { draw: 1, opacity: 1 } });
const w1 = wave(5.5);
const w2 = wave(8.5);

export default registerMorpCon(defineMorpCon({
  name: 'space-probe',
  title: 'Space Probe',
  category: 'lab',
  tier: 'paid',
  tags: ['probe', 'satellite', 'voyager', 'space', 'signal'],
  states: ['idle', 'transmitting'],
  duration: 600,
  parts: {
    dish: { d: 'M 6.5 11 A 4.5 4 0 0 0 15.5 11 Z', ...AIM },
    feed: { d: line(11, 11, 11, 8), ...AIM },
    mast: { d: line(11, 15, 11, 16.5) },
    body: { d: rect(7.5, 16.5, 7, 4.5, 1) },
    panelL: { d: line(3, 18.75, 7.5, 18.75) },
    panelR: { d: line(14.5, 18.75, 19, 18.75) },
    w1,
    w2,
  },
  loops: {
    transmitting: (t) => ({
      w1: { opacity: 0.55 + 0.45 * Math.sin(t / 180) },
      w2: { opacity: 0.55 + 0.45 * Math.sin(t / 180 - 1.4) },
    }),
  },
  transitions: {
    'idle>transmitting': {
      dish: { span: 0.6, ease: 'outBack' },
      feed: { span: 0.6, ease: 'outBack' },
      w1: { delay: 0.45, span: 0.35, ease: 'out' },
      w2: { delay: 0.6, span: 0.4, ease: 'out' },
    },
    'transmitting>idle': {
      w1: { span: 0.3 },
      w2: { span: 0.3 },
      dish: { delay: 0.25, span: 0.75 },
      feed: { delay: 0.25, span: 0.75 },
    },
  },
}));
