/** @mc-source  Camera on ↔ off — a slash cuts through the video camera. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const slash = line(3.5, 3.5, 20.5, 20.5);

export default registerMorpCon(defineMorpCon({
  name: 'camera',
  title: 'Camera',
  category: 'devices',
  tier: 'paid',
  tags: ['camera', 'video', 'webcam', 'video camera', 'call', 'record', 'off', 'on'],
  states: ['on', 'off'],
  duration: 420,
  parts: {
    gap: { role: 'mask', d: slash, maskWidth: 2.6, draw: 0, off: { draw: 1 } },
    body: { d: rect(2, 6, 14, 12, 2.5), mask: 'gap', origin: [9, 12] },
    lens: { d: poly([16, 10.5], [21.5, 7.5], [21.5, 16.5], [16, 13.5]), mask: 'gap', origin: [16, 12] },
    slash: { d: slash, draw: 0, off: { draw: 1 } },
  },
  timing: { slash: { ease: 'out' }, gap: { ease: 'out' } },
  transitions: {
    'off>on': { slash: { span: 0.5 }, gap: { span: 0.5 }, body: { delay: 0.3, span: 0.7, pop: 0.06 }, lens: { delay: 0.35, span: 0.65, pop: 0.2 } },
  },
}));
