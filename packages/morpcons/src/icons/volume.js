/** @mc-source  Sound on ↔ muted — the waves fold away and an X draws in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'volume',
  title: 'Volume',
  category: 'audio-video',
  tier: 'paid',
  tags: ['volume', 'sound', 'mute', 'speaker', 'audio', 'unmute'],
  states: ['on', 'muted'],
  duration: 460,
  parts: {
    speaker: { d: polygon([3.5, 9.5], [7.5, 9.5], [12.5, 5], [12.5, 19], [7.5, 14.5], [3.5, 14.5]) },
    wave1: { d: 'M 16 9 A 4.2 4.2 0 0 1 16 15', origin: [13, 12], muted: { draw: 0, scale: 0.6, opacity: 0 } },
    wave2: { d: 'M 18.5 6 A 8.5 8.5 0 0 1 18.5 18', origin: [13, 12], muted: { draw: 0, scale: 0.6, opacity: 0 } },
    x1: { d: line(16.5, 9.5, 21.5, 14.5), draw: 0, muted: { draw: 1 } },
    x2: { d: line(21.5, 9.5, 16.5, 14.5), draw: 0, muted: { draw: 1 } },
  },
  transitions: {
    'on>muted': { wave2: { span: 0.45 }, wave1: { delay: 0.1, span: 0.45 }, x1: { delay: 0.45, span: 0.35 }, x2: { delay: 0.6, span: 0.4 } },
    'muted>on': { x1: { span: 0.35 }, x2: { span: 0.35 }, wave1: { delay: 0.3, span: 0.45, ease: 'out' }, wave2: { delay: 0.45, span: 0.55, ease: 'out' } },
  },
}));
