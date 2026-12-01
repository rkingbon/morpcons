/** @mc-source  Pig: idle ↔ happy — the curly tail spins a full loop and the snout wiggles up. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, ellipsePts, line, poly, rect } from '../shapes.js';

const body = blob(ellipsePts(11, 13, 7.5, 5.5, 12));
const tail = blob([[3.8, 11.4], [2.6, 10.6], [2.7, 9.1], [3.9, 9], [3.9, 10.3], [2.5, 11.4]], { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'pig',
  title: 'Pig',
  category: 'creatures',
  tier: 'paid',
  tags: ['pig', 'farm', 'piglet', 'hog', 'animal'],
  states: ['idle', 'happy'],
  duration: 620,
  parts: {
    body: { d: body },
    snout: { d: rect(18.5, 11, 2.6, 3.8, 1.2), origin: [18.5, 12.9], happy: { rotate: -16 } },
    ear: { d: poly([13.2, 7.8], [14.8, 4.6], [16.6, 9.3]) },
    eye: { d: circle(15.8, 11.2, 0.9), fill: 1 },
    legs: { d: `${line(7.4, 17.8, 7.4, 20.6)} ${line(14.6, 17.8, 14.6, 20.6)}` },
    tail: { d: tail, origin: [3.8, 11.4], happy: { rotate: 360 } },
  },
  transitions: {
    'idle>happy': {
      tail: { span: 0.9, ease: 'inOut' },
      snout: { delay: 0.15, span: 0.85, ease: 'outBack', wiggle: 10 },
    },
    'happy>idle': {
      tail: { span: 0.9, ease: 'inOut' },
      snout: { span: 0.6 },
    },
  },
}));
