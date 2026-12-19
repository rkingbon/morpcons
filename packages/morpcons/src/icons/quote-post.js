/** @mc-source  Quote Post: idle ↔ quoted — a small post card drops into the bubble as a quote mark draws in at the top. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const bubble = 'M 5 3 L 19 3 Q 21.5 3 21.5 5.5 L 21.5 15 Q 21.5 17.5 19 17.5 L 10.5 17.5 L 6.5 21 L 6.5 17.5 L 5 17.5 Q 2.5 17.5 2.5 15 L 2.5 5.5 Q 2.5 3 5 3 Z';

export default registerMorpCon(defineMorpCon({
  name: 'quote-post',
  title: 'Quote Post',
  category: 'community',
  tier: 'paid',
  tags: ['quote post', 'quote tweet', 'share with comment', 'embed', 'repost', 'social'],
  states: ['idle', 'quoted'],
  duration: 700,
  parts: {
    bubble: { d: bubble },
    text: { d: line(6.5, 7.5, 17.5, 7.5), quoted: { d: line(11.5, 7.5, 17.5, 7.5) } },
    quote: { d: 'M 6.8 6.5 L 6.8 8 L 6 9.5 M 9.2 6.5 L 9.2 8 L 8.4 9.5', draw: 0, quoted: { draw: 1 } },
    card: { d: rect(6.5, 11, 11, 3.5, 1.2), y: -1, quoted: { y: 0.8 } },
  },
  timing: {
    text: { span: 0.45 },
    card: { span: 0.6, ease: 'outBack' },
    quote: { delay: 0.35, span: 0.65, ease: 'out' },
  },
  transitions: { 'quoted>idle': { quote: { delay: 0, span: 0.4 }, card: { delay: 0.2, span: 0.5, ease: 'in' }, text: { delay: 0.4, span: 0.5 } } },
}));
