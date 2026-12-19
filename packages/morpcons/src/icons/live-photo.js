/** @mc-source  Live Photo: off ↔ on — the slash withdraws, the center fills and the rings pulse out from it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar } from '../shapes.js';

const O = [12, 12];
const SLASH = line(3.5, 3.5, 20.5, 20.5);
const DOTS = Array.from({ length: 12 }, (_, i) => circle(...polar(12, 12, 9.3, i * 30 + 15), 0.2)).join(' ');
const wave = (t, p) => 0.5 - 0.5 * Math.cos((t / 1400 - p) * Math.PI * 2);

export default registerMorpCon(defineMorpCon({
  name: 'live-photo',
  title: 'Live Photo',
  category: 'camera',
  tier: 'paid',
  tags: ['live', 'photo', 'motion', 'moment'],
  states: ['off', 'on'],
  duration: 560,
  parts: {
    gap: { role: 'mask', d: SLASH, maskWidth: 2.6, on: { draw: 0 } },
    core: { d: circle(12, 12, 2), origin: O, mask: 'gap', on: { fill: 1 } },
    ring: { d: circle(12, 12, 5.5), origin: O, mask: 'gap' },
    dots: { d: DOTS, origin: O, mask: 'gap' },
    slash: { d: SLASH, on: { draw: 0 } },
  },
  timing: { slash: { span: 0.45, ease: 'out' }, gap: { span: 0.45, ease: 'out' } },
  transitions: {
    'off>on': {
      core: { delay: 0.3, span: 0.5, pop: 0.3 },
      ring: { delay: 0.4, span: 0.5, pop: 0.12 },
      dots: { delay: 0.5, span: 0.5, pop: 0.08 },
    },
  },
  loops: {
    on: (t) => ({ ring: { scale: 1 + 0.08 * wave(t, 0) }, dots: { opacity: 1 - 0.5 * wave(t, 0.2), scale: 1 + 0.04 * wave(t, 0.2) } }),
  },
}));
