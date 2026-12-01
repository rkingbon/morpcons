/** @mc-source  Bird: perched ↔ flying — the folded wing opens into a raised arc and the body lifts off the branch. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line, poly } from '../shapes.js';

const body = blob([
  [14.8, 5.6], [17.6, 7.2], [17.8, 10], [16.6, 13], [13.6, 15.8], [9.6, 16.2], [6.4, 14.6],
  [2.8, 13.2, 0], [6.2, 11.6], [9.8, 10.2], [12.4, 7],
]);
const LIFT = { y: -3.5 };

export default registerMorpCon(defineMorpCon({
  name: 'bird',
  title: 'Bird',
  category: 'creatures',
  tier: 'free',
  tags: ['bird', 'fly', 'tweet', 'animal', 'wing'],
  states: ['perched', 'flying'],
  duration: 560,
  parts: {
    branch: { d: line(3, 20.5, 21, 20.5) },
    legs: { d: `${line(10.6, 16.2, 10.6, 20.5)} ${line(13.4, 15.6, 13.4, 20.5)}`, flying: { d: `${line(10.6, 16.2, 9.6, 17.4)} ${line(13.4, 15.6, 12.4, 16.8)}`, opacity: 0, ...LIFT } },
    body: { d: body, flying: LIFT },
    beak: { d: poly([17.8, 7.4], [20.6, 8.5], [17.8, 9.6]), flying: LIFT },
    eye: { d: circle(15.4, 8, 0.9), fill: 1, flying: LIFT },
    wing: {
      d: blob([[8.4, 12.4], [11.4, 14.2, 0.4], [14.6, 12]], { closed: false }),
      origin: [9, 10.5],
      flying: { d: blob([[9.4, 10.4], [6.4, 3.8, 0.4], [13.8, 9.6]], { closed: false }), ...LIFT },
    },
  },
  transitions: {
    'perched>flying': {
      legs: { span: 0.4 },
      wing: { span: 0.7, ease: 'outBack' },
      body: { delay: 0.15, span: 0.85, ease: 'outBack' },
      beak: { delay: 0.15, span: 0.85, ease: 'outBack' },
      eye: { delay: 0.15, span: 0.85, ease: 'outBack' },
    },
    'flying>perched': {
      body: { span: 0.75, ease: 'inOut' },
      beak: { span: 0.75, ease: 'inOut' },
      eye: { span: 0.75, ease: 'inOut' },
      wing: { delay: 0.2, span: 0.8 },
      legs: { delay: 0.5, span: 0.5 },
    },
  },
  loops: {
    flying: (t) => {
      const bob = { y: Math.sin(t / 260) * 0.6 };
      return { body: bob, beak: bob, eye: bob, wing: { y: bob.y, rotate: Math.sin(t / 130) * 8 } };
    },
  },
}));
