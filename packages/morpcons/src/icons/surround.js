/** @mc-source  Surround: stereo ↔ surround — the sound arcs on the left and right stretch round until they nearly enclose the listener. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc as arcPath, circle } from '../shapes.js';

const C = [12, 12];
const wave = (r, s, sur) => ({ d: arcPath(12, 12, r, s[0], s[1]), surround: { d: arcPath(12, 12, r, sur[0], sur[1]) } });

export default registerMorpCon(defineMorpCon({
  name: 'surround',
  title: 'Surround',
  category: 'audio-video',
  tier: 'paid',
  tags: ['surround', 'sound', 'spatial', 'audio'],
  states: ['stereo', 'surround'],
  duration: 620,
  parts: {
    dot: { d: circle(12, 12, 2), fill: 1, origin: C },
    rIn: wave(5.5, [-35, 35], [-58, 58]),
    lIn: wave(5.5, [145, 215], [122, 238]),
    rOut: wave(9.5, [-30, 30], [-62, 62]),
    lOut: wave(9.5, [150, 210], [118, 242]),
  },
  timing: { rIn: { ease: 'outBack' }, lIn: { ease: 'outBack' }, rOut: { delay: 0.15, span: 0.85, ease: 'outBack' }, lOut: { delay: 0.15, span: 0.85, ease: 'outBack' } },
  transitions: { 'stereo>surround': { dot: { span: 0.6, pop: 0.3 } } },
}));
