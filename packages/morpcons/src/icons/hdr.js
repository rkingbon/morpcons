/** @mc-source  HDR: off ↔ on — the slash through the HDR letters retracts and each letter pops in turn. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const SLASH = line(3, 4, 21, 20);
const H = 'M 3 7.5 L 3 16.5 M 7 7.5 L 7 16.5 M 3 12 L 7 12';
const D = 'M 10 7.5 L 10 16.5 L 11.5 16.5 Q 14.5 16.5 14.5 12 Q 14.5 7.5 11.5 7.5 Z';
const R = 'M 17.5 16.5 L 17.5 7.5 L 19 7.5 Q 21.5 7.5 21.5 10 Q 21.5 12.5 19 12.5 L 17.5 12.5 M 19.5 12.5 L 21.5 16.5';

export default registerMorpCon(defineMorpCon({
  name: 'hdr',
  title: 'HDR',
  category: 'camera',
  tier: 'paid',
  tags: ['hdr', 'high', 'dynamic', 'range'],
  states: ['off', 'on'],
  duration: 600,
  parts: {
    gap: { role: 'mask', d: SLASH, maskWidth: 2.6, on: { draw: 0 } },
    h: { d: H, mask: 'gap', origin: [5, 12] },
    dd: { d: D, mask: 'gap', origin: [12, 12] },
    r: { d: R, mask: 'gap', origin: [19.5, 12] },
    slash: { d: SLASH, on: { draw: 0 } },
  },
  timing: { slash: { span: 0.45, ease: 'out' }, gap: { span: 0.45, ease: 'out' } },
  transitions: {
    'off>on': {
      h: { delay: 0.3, span: 0.4, pop: 0.18 },
      dd: { delay: 0.42, span: 0.4, pop: 0.18 },
      r: { delay: 0.54, span: 0.4, pop: 0.18 },
    },
  },
}));
