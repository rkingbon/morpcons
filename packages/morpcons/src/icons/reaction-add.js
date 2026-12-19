/** @mc-source  Add Reaction: idle ↔ picking — the smiley's plus badge blooms into a reaction bar of three choices above the smiley as it shrinks down. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, rect } from '../shapes.js';

const B = [19, 5];
const PLUS = 'M 19 2 L 19 8 M 16 5 L 22 5';
const bloom = { origin: B, opacity: 0, scale: 0.2, picking: { opacity: 1, scale: 1 } };
const dot = (x) => ({ d: circle(x, 5, 0.9), fill: 1, ...bloom });

export default registerMorpCon(defineMorpCon({
  name: 'reaction-add',
  title: 'Add Reaction',
  category: 'community',
  tier: 'free',
  tags: ['reaction', 'emoji reaction', 'react', 'add emoji', 'feedback', 'social'],
  states: ['idle', 'picking'],
  duration: 640,
  parts: {
    m: { role: 'mask', d: circle(19, 5, 4.4), fill: 1, origin: B, picking: { opacity: 0, scale: 0.2 } },
    face: { d: circle(10.5, 13.5, 8), mask: 'm', picking: { d: circle(12, 15.5, 6) } },
    eyeL: { d: circle(7.8, 11.2, 1), fill: 1, picking: { d: circle(9.9, 14, 0.8) } },
    eyeR: { d: circle(13.2, 11.2, 1), fill: 1, picking: { d: circle(14.1, 14, 0.8) } },
    smile: { d: arc(10.5, 13.5, 4.5, 30, 150), picking: { d: arc(12, 15.6, 3.3, 30, 150) } },
    plus: { d: PLUS, origin: B, picking: { opacity: 0, scale: 0.2, rotate: 90 } },
    bar: { d: rect(3, 2, 18, 6, 3), ...bloom },
    d1: dot(7.5), d2: dot(12), d3: dot(16.5),
  },
  transitions: {
    'idle>picking': {
      plus: { span: 0.4 }, m: { span: 0.4 },
      face: { span: 0.6 }, eyeL: { span: 0.6 }, eyeR: { span: 0.6 }, smile: { span: 0.6 },
      bar: { delay: 0.3, span: 0.6, ease: 'outBack' },
      d1: { delay: 0.45, span: 0.5, ease: 'outBack' }, d2: { delay: 0.45, span: 0.5, ease: 'outBack' }, d3: { delay: 0.45, span: 0.5, ease: 'outBack' },
    },
    'picking>idle': {
      bar: { span: 0.4 }, d1: { span: 0.4 }, d2: { span: 0.4 }, d3: { span: 0.4 },
      face: { delay: 0.2, span: 0.7, ease: 'outBack' }, eyeL: { delay: 0.2, span: 0.7 }, eyeR: { delay: 0.2, span: 0.7 }, smile: { delay: 0.2, span: 0.7 },
      plus: { delay: 0.4, span: 0.6, ease: 'outBack' }, m: { delay: 0.4, span: 0.6, ease: 'outBack' },
    },
  },
}));
