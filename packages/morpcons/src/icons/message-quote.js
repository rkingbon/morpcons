/** @mc-source  Quote Message: idle ↔ quoted — a quote bar draws down the bubble's left side and the text lines slide over to make room. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const bubble = 'M 21 15 A 2 2 0 0 1 19 17 L 7 17 L 3 21 L 3 5 A 2 2 0 0 1 5 3 L 19 3 A 2 2 0 0 1 21 5 Z';

export default registerMorpCon(defineMorpCon({
  name: 'message-quote',
  title: 'Quote Message',
  category: 'messaging',
  tier: 'paid',
  tags: ['quote', 'quote message', 'cite', 'reply', 'blockquote', 'chat'],
  states: ['idle', 'quoted'],
  duration: 540,
  parts: {
    bubble: { d: bubble, origin: [12, 10] },
    bar: { d: line(7.5, 7, 7.5, 13), draw: 0, quoted: { draw: 1 } },
    top: { d: line(7.5, 8, 16.5, 8), quoted: { d: line(11, 8, 17, 8) } },
    bottom: { d: line(7.5, 12, 13.5, 12), quoted: { d: line(11, 12, 15, 12) } },
  },
  transitions: {
    'idle>quoted': {
      top: { span: 0.55, ease: 'outBack' },
      bottom: { delay: 0.08, span: 0.55, ease: 'outBack' },
      bar: { delay: 0.35, span: 0.65, ease: 'out' },
    },
    'quoted>idle': {
      bar: { span: 0.4 },
      top: { delay: 0.25, span: 0.75, ease: 'outBack' },
      bottom: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
  },
}));
