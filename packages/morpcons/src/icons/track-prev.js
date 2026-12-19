/** @mc-source  Previous Track: idle ↔ skipped — the outline triangle jumps back through the bar and a solid one slides in behind it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

const TRI = polygon([19, 5], [9, 12], [19, 19]);

export default registerMorpCon(defineMorpCon({
  name: 'track-prev',
  title: 'Previous Track',
  category: 'audio-video',
  tier: 'free',
  tags: ['previous', 'back', 'track', 'skip'],
  states: ['idle', 'skipped'],
  duration: 560,
  parts: {
    old: { d: TRI, origin: [15, 12], skipped: { x: -9, scale: 0.5, opacity: 0 } },
    tri: { d: TRI, origin: [15, 12], fill: 1, x: 6, scale: 0.6, opacity: 0, skipped: { x: 0, scale: 1, opacity: 1 } },
    bar: { d: line(5, 5, 5, 19) },
  },
  timing: {
    old: { span: 0.45, ease: 'in' },
    bar: { delay: 0.2, span: 0.4, pop: 0.15 },
    tri: { delay: 0.35, span: 0.65, ease: 'outBack' },
  },
  transitions: {
    'skipped>idle': {
      tri: { delay: 0, span: 0.5, ease: 'in' },
      old: { delay: 0.35, span: 0.65, ease: 'outBack' },
    },
  },
}));
