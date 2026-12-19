/** @mc-source  Cinema Mode: off ↔ on — the player frame widens to the edges and black letterbox bars slide in top and bottom. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { polygon, rect } from '../shapes.js';

// Bar that hugs the frame's top (or bottom) edge; h = band height.
const bar = (x, y, w, h, top) => {
  const y2 = top ? y + h : y - h;
  return `M ${x} ${y2} L ${x} ${y} L ${x + w} ${y} L ${x + w} ${y2} Z`;
};

export default registerMorpCon(defineMorpCon({
  name: 'cinema-mode',
  title: 'Cinema Mode',
  category: 'audio-video',
  tier: 'paid',
  tags: ['cinema', 'mode', 'theater', 'wide'],
  states: ['off', 'on'],
  duration: 560,
  parts: {
    frame: { d: rect(5, 6, 14, 12, 2), on: { d: rect(2, 5, 20, 14, 1.5) } },
    top: { d: bar(5, 6, 14, 0, true), fill: 1, opacity: 0, on: { d: bar(2, 5, 20, 3, true), opacity: 1 } },
    bottom: { d: bar(5, 18, 14, 0, false), fill: 1, opacity: 0, on: { d: bar(2, 19, 20, 3, false), opacity: 1 } },
    play: { d: polygon([10.5, 9.8], [14, 12], [10.5, 14.2]) },
  },
  timing: { frame: { span: 0.6, ease: 'out' }, top: { delay: 0.3, span: 0.7, ease: 'out' }, bottom: { delay: 0.3, span: 0.7, ease: 'out' } },
  transitions: { 'on>off': { top: { delay: 0, span: 0.5 }, bottom: { delay: 0, span: 0.5 }, frame: { delay: 0.3, span: 0.7 } } },
}));
