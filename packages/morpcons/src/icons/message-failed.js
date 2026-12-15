/** @mc-source  Failed Message: sending ↔ failed — the spinner in the bubble stops and turns into an exclamation mark, the bubble shakes. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line } from '../shapes.js';

const bubble = 'M 21 15 A 2 2 0 0 1 19 17 L 7 17 L 3 21 L 3 5 A 2 2 0 0 1 5 3 L 19 3 A 2 2 0 0 1 21 5 Z';
const S = [12, 10];

export default registerMorpCon(defineMorpCon({
  name: 'message-failed',
  title: 'Failed Message',
  category: 'messaging',
  tier: 'paid',
  tags: ['failed', 'not sent', 'error', 'retry', 'message', 'undelivered'],
  states: ['sending', 'failed'],
  duration: 560,
  parts: {
    bubble: { d: bubble, origin: [12, 10] },
    spinner: { d: arc(S[0], S[1], 3.5, -90, 180), origin: S, failed: { d: arc(S[0], S[1], 3.5, -90, -89), opacity: 0, rotate: 180 } },
    stem: { d: line(12, 6.5, 12, 10.5), draw: 0, failed: { draw: 1 } },
    dot: { d: circle(12, 13.5, 1), fill: 1, origin: [12, 13.5], scale: 0, failed: { scale: 1 } },
  },
  loops: { sending: (t) => ({ spinner: { rotate: t * 0.4 } }) },
  transitions: {
    'sending>failed': {
      spinner: { span: 0.35, ease: 'in' },
      stem: { delay: 0.35, span: 0.45, ease: 'out' },
      dot: { delay: 0.6, span: 0.4, ease: 'outBack' },
      bubble: { delay: 0.4, span: 0.6, shake: 1.6 },
    },
    'failed>sending': {
      dot: { span: 0.35 },
      stem: { span: 0.45 },
      spinner: { delay: 0.3, span: 0.7, ease: 'out' },
    },
  },
}));
