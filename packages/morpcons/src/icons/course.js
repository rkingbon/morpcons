/** @mc-source  Course: idle ↔ enrolled — the play triangle on the course cover pulses and the badge's plus folds into a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polygon, rect } from '../shapes.js';

const B = [17.5, 17];

export default registerMorpCon(defineMorpCon({
  name: 'course',
  title: 'Course',
  category: 'learning',
  tier: 'free',
  tags: ['course', 'class', 'online course', 'training', 'enroll'],
  states: ['idle', 'enrolled'],
  duration: 520,
  parts: {
    cut: { role: 'mask', d: circle(B[0], B[1], 6.2), fill: 1 },
    cover: { d: rect(2, 3, 17, 14, 2.5), mask: 'cut' },
    play: { d: polygon([8, 6.8], [13, 10], [8, 13.2]), origin: [10, 10] },
    badge: { d: circle(B[0], B[1], 4.5), origin: B },
    // plus → check: the bar becomes the short arm, the stem the long arm
    armA: { d: line(15.5, 17, 19.5, 17), enrolled: { d: line(15.6, 17.1, 17, 18.5) } },
    armB: { d: line(17.5, 15, 17.5, 19), enrolled: { d: line(17, 18.5, 19.6, 15.6) } },
  },
  transitions: {
    'idle>enrolled': {
      play: { span: 0.5, pop: 0.3 },
      armA: { delay: 0.25, span: 0.75, ease: 'outBack' },
      armB: { delay: 0.25, span: 0.75, ease: 'outBack' },
      badge: { delay: 0.3, span: 0.6, pop: 0.15 },
    },
    'enrolled>idle': {
      armA: { span: 0.7, ease: 'inOut' },
      armB: { span: 0.7, ease: 'inOut' },
    },
  },
}));
