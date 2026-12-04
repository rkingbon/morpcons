/** @mc-source  pH Test: acid → neutral → base — a dropper drips onto the strip and the matching colour pad (top, middle, bottom) lights up solid. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon, rect } from '../shapes.js';

const pad = (y) => polygon([9.5, y], [14.5, y], [14.5, y + 0.2], [9.5, y + 0.2]);
const drip = { drop: { span: 1, flash: 1 }, p1: { delay: 0.3, span: 0.5 }, p2: { delay: 0.3, span: 0.5 }, p3: { delay: 0.3, span: 0.5 } };
const dim = 0.22;

export default registerMorpCon(defineMorpCon({
  name: 'ph-test',
  title: 'pH Test',
  category: 'lab',
  tier: 'paid',
  tags: ['ph', 'acid', 'base', 'litmus', 'chemistry'],
  states: ['acid', 'neutral', 'base'],
  duration: 560,
  parts: {
    strip: { d: rect(7, 10, 10, 11.5, 2) },
    p1: { d: pad(13), fill: 1, opacity: 1, neutral: { opacity: dim }, base: { opacity: dim } },
    p2: { d: pad(15.7), fill: 1, opacity: dim, neutral: { opacity: 1 }, base: { opacity: dim } },
    p3: { d: pad(18.4), fill: 1, opacity: dim, neutral: { opacity: dim }, base: { opacity: 1 } },
    bulb: { d: line(12, 2.5, 12, 3.5) },
    collar: { d: line(10.5, 5, 13.5, 5) },
    nozzle: { d: line(12, 5, 12, 6.3) },
    drop: { d: line(12, 8, 12, 8), opacity: 0 },
  },
  transitions: {
    'acid>neutral': drip,
    'neutral>base': drip,
    'base>neutral': drip,
    'neutral>acid': drip,
    'acid>base': drip,
    'base>acid': drip,
  },
}));
