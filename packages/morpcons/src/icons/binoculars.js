/** @mc-source  Binoculars: idle ↔ looking — the barrels extend, the lenses widen and a glint sweeps across the glass. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line, poly } from '../shapes.js';

// Front view: two barrels narrowing up to the eyepieces, big lenses at the bottom, a bridge between.
const barrel = (cx, top, r) => poly([cx - r * 0.8, 16.5 - r * 0.6], [cx - 1.8, top], [cx + 1.8, top], [cx + r * 0.8, 16.5 - r * 0.6]);
const LX = 6.4, RX = 17.6;

export default registerMorpCon(defineMorpCon({
  name: 'binoculars',
  title: 'Binoculars',
  category: 'outdoors',
  tier: 'free',
  tags: ['binoculars', 'birdwatching', 'look', 'explore', 'spot'],
  states: ['idle', 'looking'],
  duration: 520,
  parts: {
    barrelL: { d: barrel(LX, 5, 3.8), looking: { d: barrel(LX, 3, 4.1) } },
    barrelR: { d: barrel(RX, 5, 3.8), looking: { d: barrel(RX, 3, 4.1) } },
    lensL: { d: circle(LX, 16.5, 3.8), looking: { d: circle(LX, 16.5, 4.1) } },
    lensR: { d: circle(RX, 16.5, 3.8), looking: { d: circle(RX, 16.5, 4.1) } },
    bridge: { d: line(8.8, 9.5, 15.2, 9.5), looking: { d: line(9, 9, 15, 9) } },
    glintL: { d: arc(LX, 16.5, 2, 190, 250), origin: [LX, 16.5], draw: 0, rotate: -90, looking: { draw: 1, rotate: 0 } },
    glintR: { d: arc(RX, 16.5, 2, 190, 250), origin: [RX, 16.5], draw: 0, rotate: -90, looking: { draw: 1, rotate: 0 } },
  },
  transitions: {
    'idle>looking': {
      barrelL: { span: 0.55, ease: 'outBack' },
      barrelR: { span: 0.55, ease: 'outBack' },
      lensL: { span: 0.55, ease: 'outBack' },
      lensR: { span: 0.55, ease: 'outBack' },
      bridge: { span: 0.55, ease: 'outBack' },
      glintL: { delay: 0.35, span: 0.65, ease: 'out' },
      glintR: { delay: 0.45, span: 0.55, ease: 'out' },
    },
    'looking>idle': {
      glintL: { span: 0.35 }, glintR: { span: 0.35 },
    },
  },
}));
