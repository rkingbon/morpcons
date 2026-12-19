/** @mc-source  Watch Later: idle ↔ added — a clock badge pops onto the corner of the video card and its hand sweeps round. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polygon, rect } from '../shapes.js';

const B = [17, 16.5];
const badge = { origin: B, scale: 0.3, opacity: 0, added: { scale: 1, opacity: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'watch-later',
  title: 'Watch Later',
  category: 'audio-video',
  tier: 'paid',
  tags: ['watch', 'later', 'save', 'queue'],
  states: ['idle', 'added'],
  duration: 640,
  parts: {
    m: { role: 'mask', d: circle(17, 16.5, 5), fill: 1, maskWidth: 2.4, origin: B, scale: 0, added: { scale: 1 } },
    card: { d: rect(2, 4, 18, 13, 2), mask: 'm' },
    play: { d: polygon([8.5, 7.7], [12.5, 10.5], [8.5, 13.3]), mask: 'm', added: { x: -1.5 } },
    clock: { d: circle(17, 16.5, 4.5), ...badge, scale: 0.6 },
    hands: { d: 'M 17 14 L 17 16.5 L 18.8 16.5', ...badge, scale: 0.6, rotate: -120, added: { scale: 1, opacity: 1, rotate: 0 } },
  },
  timing: { m: { span: 0.6, ease: 'outBack' }, clock: { span: 0.6, ease: 'outBack' }, hands: { span: 1, ease: 'out' }, play: { span: 0.5 } },
  transitions: { 'added>idle': { hands: { span: 0.5, ease: 'in' }, clock: { span: 0.5, ease: 'in' }, m: { span: 0.6, ease: 'in' } } },
}));
