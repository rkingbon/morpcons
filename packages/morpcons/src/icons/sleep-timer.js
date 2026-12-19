/** @mc-source  Sleep Timer: off ↔ on — the moon fills, the ring around it drains like a countdown and a small z drifts into the gap. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, poly } from '../shapes.js';

const MOON = 'M 12 6.6 A 3.6 3.6 0 0 0 17.4 12 A 5.4 5.4 0 1 1 12 6.6 Z';
const Z = poly([3, 3], [6.5, 3], [3, 6.5], [6.5, 6.5]);

export default registerMorpCon(defineMorpCon({
  name: 'sleep-timer',
  title: 'Sleep Timer',
  category: 'audio-video',
  tier: 'paid',
  tags: ['sleep', 'timer', 'bedtime', 'stop'],
  states: ['off', 'on'],
  duration: 640,
  parts: {
    ring: { d: arc(12, 12, 9.5, -90, 270), on: { draw: 0.68 } },
    moon: { d: MOON, origin: [12, 12], on: { fill: 1 } },
    z: { d: Z, origin: [4.75, 4.75], opacity: 0, scale: 0.3, y: 2, on: { opacity: 1, scale: 1, y: 0 } },
  },
  timing: { ring: { span: 0.8, ease: 'inOut' }, moon: { span: 0.5, pop: 0.12 }, z: { delay: 0.5, span: 0.5, ease: 'outBack' } },
  transitions: { 'on>off': { z: { delay: 0, span: 0.3 } } },
}));
