/** @mc-source  Accepted Answer: idle ↔ accepted — the answer's text lines fade, the bubble fills solid and a check is cut out of it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const bubble = 'M 5 3.5 L 19 3.5 Q 21.5 3.5 21.5 6 L 21.5 14.5 Q 21.5 17 19 17 L 17.5 17 L 17.5 21 L 13 17 L 5 17 Q 2.5 17 2.5 14.5 L 2.5 6 Q 2.5 3.5 5 3.5 Z';
const CHECK = poly([8, 10.3], [10.8, 13.1], [16, 7.9]);

export default registerMorpCon(defineMorpCon({
  name: 'answer',
  title: 'Accepted Answer',
  category: 'community',
  tier: 'paid',
  tags: ['answer', 'accepted', 'solution', 'q&a', 'best answer', 'resolved'],
  states: ['idle', 'accepted'],
  duration: 700,
  parts: {
    m: { role: 'mask', d: CHECK, fill: 0, maskWidth: 2.2, draw: 0, accepted: { draw: 1 } },
    bubble: { d: bubble, mask: 'm', origin: [12, 12], accepted: { fill: 1 } },
    top: { d: line(7, 8.5, 17, 8.5), accepted: { d: line(12, 8.5, 12, 8.5), opacity: 0 } },
    low: { d: line(7, 12.5, 13, 12.5), accepted: { d: line(10, 12.5, 10, 12.5), opacity: 0 } },
  },
  timing: {
    top: { span: 0.4 }, low: { span: 0.4 },
    bubble: { delay: 0.2, span: 0.5, pop: 0.08 },
    m: { delay: 0.35, span: 0.65, ease: 'out' },
  },
  transitions: { 'accepted>idle': { m: { delay: 0, span: 0.4 }, bubble: { delay: 0.1, span: 0.5 }, top: { delay: 0.45, span: 0.55 }, low: { delay: 0.45, span: 0.55 } } },
}));
