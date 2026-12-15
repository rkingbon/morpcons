/** @mc-source  Snooze Notifications: idle ↔ snoozed — the bell tilts over sleepily and a small z floats up beside it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

const tilt = { origin: [12, 4], snoozed: { rotate: 14, x: -1.5, y: 0.5 } };

export default registerMorpCon(defineMorpCon({
  name: 'bell-snooze',
  title: 'Snooze Notifications',
  category: 'alerts',
  tier: 'free',
  tags: ['snooze', 'notifications', 'remind later', 'bell', 'pause', 'mute'],
  states: ['idle', 'snoozed'],
  duration: 640,
  parts: {
    bell: { d: 'M 6 16.5 L 6 11 A 6 6 0 0 1 18 11 L 18 16.5 L 19.5 18 L 4.5 18 Z', ...tilt },
    clapper: { d: 'M 10.2 21 A 2 2 0 0 0 13.8 21', ...tilt },
    z: { d: poly([17.5, 2.5], [21, 2.5], [17.5, 6.5], [21, 6.5]), origin: [19.25, 4.5], opacity: 0, y: 4, scale: 0.5, snoozed: { opacity: 1, y: 0, scale: 1 } },
  },
  loops: { snoozed: (t) => ({ z: { y: Math.sin(t / 420) * 0.8 }, bell: { rotate: Math.sin(t / 700) * 2 }, clapper: { rotate: Math.sin(t / 700) * 2 } }) },
  timing: {
    bell: { span: 0.8, ease: 'inOut' },
    clapper: { delay: 0.05, span: 0.8, ease: 'inOut' },
    z: { delay: 0.45, span: 0.55, ease: 'out' },
  },
}));
