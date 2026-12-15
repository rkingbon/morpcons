/** @mc-source  Resolve Comment: open ↔ resolved — the text lines fade, a check draws in and the bubble's tail tucks in so it closes into a circle. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const shape = (tx, ty) => `M 7.9 20 A 9 9 0 1 0 4 16.1 L ${tx} ${ty} Z`;

export default registerMorpCon(defineMorpCon({
  name: 'comment-resolve',
  title: 'Resolve Comment',
  category: 'messaging',
  tier: 'paid',
  tags: ['resolve', 'resolved comment', 'done', 'review', 'thread', 'feedback'],
  states: ['open', 'resolved'],
  duration: 560,
  parts: {
    bubble: { d: shape(2, 22), origin: [12, 12], resolved: { d: shape(5.64, 18.36) } },
    top: { d: line(8, 9.5, 16, 9.5), resolved: { opacity: 0 } },
    bottom: { d: line(8, 13.5, 13, 13.5), resolved: { opacity: 0 } },
    check: { d: poly([8, 12.2], [10.8, 15], [16, 9.6]), draw: 0, resolved: { draw: 1 } },
  },
  transitions: {
    'open>resolved': {
      top: { span: 0.35 },
      bottom: { span: 0.35 },
      bubble: { delay: 0.15, span: 0.7, ease: 'outBack', pop: 0.06 },
      check: { delay: 0.35, span: 0.65, ease: 'out' },
    },
    'resolved>open': {
      check: { span: 0.4 },
      bubble: { delay: 0.2, span: 0.8, ease: 'outBack' },
      top: { delay: 0.45, span: 0.55 },
      bottom: { delay: 0.5, span: 0.5 },
    },
  },
}));
