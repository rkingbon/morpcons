/** @mc-source  Bluetooth off ↔ on — a slash cuts the rune; turning on pops it back. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const slash = line(3.5, 3.5, 20.5, 20.5);

export default registerMorpCon(defineMorpCon({
  name: 'bluetooth',
  title: 'Bluetooth',
  category: 'networks',
  tier: 'paid',
  tags: ['bluetooth', 'wireless', 'pairing', 'connect', 'device', 'on', 'off'],
  states: ['off', 'on'],
  duration: 440,
  parts: {
    gap: { role: 'mask', d: slash, maskWidth: 2.6, draw: 1, on: { draw: 0 } },
    rune: { d: poly([7, 7], [17, 17], [12, 22], [12, 2], [17, 7], [7, 17]), mask: 'gap' },
    slash: { d: slash, draw: 1, on: { draw: 0 } },
  },
  transitions: {
    'off>on': { slash: { span: 0.5 }, gap: { span: 0.5 }, rune: { delay: 0.3, span: 0.7, pop: 0.12 } },
    'on>off': { slash: { ease: 'out' }, gap: { ease: 'out' } },
  },
}));
