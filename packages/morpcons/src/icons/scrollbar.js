/** @mc-source  Scrollbar: idle ↔ scrolling — the thumb slides down its track from the top to the middle while the page lines nudge up. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'scrollbar',
  title: 'Scrollbar',
  category: 'layout',
  tier: 'paid',
  tags: ['scrollbar', 'scroll', 'track', 'thumb', 'overflow', 'page'],
  states: ['idle', 'scrolling'],
  duration: 520,
  parts: {
    frame: { d: rect(3, 4, 18, 16, 2) },
    track: { d: line(17, 7.5, 17, 16.5), opacity: 0.35 },
    thumb: { d: rect(16, 7.5, 2, 3.5, 1), fill: 1, scrolling: { d: rect(16, 10.25, 2, 3.5, 1) } },
    page: { d: `${line(6.5, 9, 12.5, 9)} ${line(6.5, 12.5, 12.5, 12.5)} ${line(6.5, 16, 10.5, 16)}`, scrolling: { y: -1.5 } },
  },
  timing: { thumb: { ease: 'outBack' }, page: { ease: 'outBack' } },
}));
