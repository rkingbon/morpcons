/** @mc-source  Hearing: hearing ↔ muted — the sound arcs fade out and a slash draws through the ear, cutting a gap. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, line } from '../shapes.js';

const slash = line(3.5, 3.5, 20.5, 20.5);
const outer = 'M 8 8.5 A 6.5 6.5 0 1 1 21 8.5 C 21 14.5 15 14.5 15 18.5 A 3.5 3.5 0 1 1 8 18.5';
const inner = 'M 17 8.5 A 2.5 2.5 0 0 0 12 8.5 L 12 9.5 A 2 2 0 1 1 12 13.5';

export default registerMorpCon(defineMorpCon({
  name: 'ear',
  title: 'Hearing',
  category: 'inclusive',
  tier: 'free',
  tags: ['ear', 'hearing', 'deaf', 'listen', 'audio', 'sound off'],
  states: ['hearing', 'muted'],
  duration: 480,
  parts: {
    gap: { role: 'mask', d: slash, maskWidth: 2.6, draw: 0, muted: { draw: 1 } },
    outer: { d: outer, mask: 'gap' },
    inner: { d: inner, mask: 'gap' },
    wave1: { d: arc(8, 12, 3.6, 140, 220), origin: [8, 12], muted: { opacity: 0, scale: 0.6 } },
    wave2: { d: arc(8, 12, 6, 140, 220), origin: [8, 12], muted: { opacity: 0, scale: 0.6 } },
    slash: { d: slash, draw: 0, muted: { draw: 1 } },
  },
  transitions: {
    'hearing>muted': { wave2: { span: 0.4 }, wave1: { delay: 0.1, span: 0.4 }, slash: { delay: 0.3, span: 0.7, ease: 'out' }, gap: { delay: 0.3, span: 0.7, ease: 'out' } },
    'muted>hearing': { slash: { span: 0.5 }, gap: { span: 0.5 }, wave1: { delay: 0.4, span: 0.5, ease: 'out' }, wave2: { delay: 0.5, span: 0.5, ease: 'out' } },
  },
}));
