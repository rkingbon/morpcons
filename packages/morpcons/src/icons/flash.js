/** @mc-source  Flash: off → auto → on — the slash draws away, a small A pops in beside the bolt, then the A drops out and the bolt fills. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

const SLASH = line(3, 3, 21, 21);
const BOLT = polygon([12, 2.5], [5, 13], [10, 13], [9, 21.5], [16, 10.5], [11, 10.5]);
const A_ORIGIN = [18.25, 17.25];

export default registerMorpCon(defineMorpCon({
  name: 'flash',
  title: 'Flash',
  category: 'camera',
  tier: 'free',
  tags: ['flash', 'flashlight', 'photo', 'lighting'],
  states: ['off', 'auto', 'on'],
  duration: 520,
  parts: {
    gap: { role: 'mask', d: SLASH, maskWidth: 2.6, auto: { draw: 0 }, on: { draw: 0 } },
    bolt: { d: BOLT, mask: 'gap', origin: [10.5, 12], on: { x: 1.5, fill: 1 } },
    slash: { d: SLASH, auto: { draw: 0 }, on: { draw: 0 } },
    a: {
      d: 'M 15.5 21 L 18.25 13.5 L 21 21 M 16.45 18.4 L 20.05 18.4',
      origin: A_ORIGIN,
      opacity: 0,
      scale: 0.3,
      auto: { opacity: 1, scale: 1 },
    },
  },
  timing: { slash: { ease: 'out' }, gap: { ease: 'out' } },
  transitions: {
    'off>auto': { slash: { span: 0.5 }, gap: { span: 0.5 }, a: { delay: 0.35, span: 0.65, ease: 'outBack' } },
    'auto>on': { a: { span: 0.4 }, bolt: { delay: 0.25, span: 0.75, ease: 'outBack', pop: 0.15 } },
    'on>off': { bolt: { span: 0.5 }, slash: { delay: 0.4, span: 0.6 }, gap: { delay: 0.4, span: 0.6 } },
  },
}));
