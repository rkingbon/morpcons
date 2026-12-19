/** @mc-source  Podcast: paused ↔ streaming — short arcs over the mic head stretch round it and pulse outward. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line } from '../shapes.js';

const C = [12, 11];
const pulse = (t, lag) => 0.55 + 0.45 * Math.max(0, Math.sin(t / 160 - lag));

export default registerMorpCon(defineMorpCon({
  name: 'podcast',
  title: 'Podcast',
  category: 'audio-video',
  tier: 'free',
  tags: ['podcast', 'show', 'episode', 'audio'],
  states: ['paused', 'streaming'],
  duration: 560,
  parts: {
    head: { d: circle(C[0], C[1], 2.5), origin: C },
    stem: { d: line(12, 15.5, 12, 21.5) },
    inner: { d: arc(C[0], C[1], 5.8, 205, 335), streaming: { d: arc(C[0], C[1], 5.8, 140, 400) } },
    outer: { d: arc(C[0], C[1], 9, 220, 320), streaming: { d: arc(C[0], C[1], 9, 140, 400) } },
  },
  timing: {
    head: { span: 0.5, pop: 0.2 },
    inner: { span: 0.75, ease: 'outBack' },
    outer: { delay: 0.2, span: 0.8, ease: 'outBack' },
  },
  loops: {
    streaming: (t) => ({ inner: { opacity: pulse(t, 0) }, outer: { opacity: pulse(t, 1.2) } }),
  },
}));
