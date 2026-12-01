/** @mc-source  Owl: awake ↔ asleep — the round eyes close into curved lids and the head tilts to one side. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, blob, circle, poly } from '../shapes.js';

const body = blob([
  [5, 3, 0], [12, 5.6], [19, 3, 0], [20, 9], [20.4, 14.2], [18, 19], [12, 21], [6, 19], [3.6, 14.2], [4, 9],
]);
const TILT = { rotate: -10 };
// Eyes: a full circle when awake, the lower rim only ("closed lid") when asleep.
const eye = (cx) => ({
  d: arc(cx, 10.6, 2.8, -90, 270),
  origin: [12, 21],
  asleep: { d: arc(cx, 9.6, 2.8, 25, 155), ...TILT },
});

export default registerMorpCon(defineMorpCon({
  name: 'owl',
  title: 'Owl',
  category: 'creatures',
  tier: 'free',
  tags: ['owl', 'night', 'bird', 'sleep', 'wisdom'],
  states: ['awake', 'asleep'],
  duration: 560,
  parts: {
    body: { d: body, origin: [12, 21], asleep: TILT },
    eyeL: eye(8.2),
    eyeR: eye(15.8),
    pupilL: { d: circle(8.2, 10.6, 0.2), fill: 1, origin: [8.2, 10.6], asleep: { scale: 0 } },
    pupilR: { d: circle(15.8, 10.6, 0.2), fill: 1, origin: [15.8, 10.6], asleep: { scale: 0 } },
    beak: { d: poly([10.8, 13.8], [12, 15.4], [13.2, 13.8]), origin: [12, 21], asleep: TILT },
  },
  transitions: {
    'awake>asleep': {
      pupilL: { span: 0.3, ease: 'in' },
      pupilR: { span: 0.3, ease: 'in' },
      eyeL: { delay: 0.1, span: 0.6 },
      eyeR: { delay: 0.1, span: 0.6 },
      body: { delay: 0.3, span: 0.7 },
      beak: { delay: 0.3, span: 0.7 },
    },
    'asleep>awake': {
      body: { span: 0.5, ease: 'out' },
      beak: { span: 0.5, ease: 'out' },
      eyeL: { span: 0.6, ease: 'outBack' },
      eyeR: { span: 0.6, ease: 'outBack' },
      pupilL: { delay: 0.5, span: 0.5, ease: 'outBack' },
      pupilR: { delay: 0.5, span: 0.5, ease: 'outBack' },
    },
  },
}));
