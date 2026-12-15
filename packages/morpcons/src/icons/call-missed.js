/** @mc-source  Missed Call: idle ↔ missed — the incoming arrow beside the handset bends into a missed-call V while the handset jolts. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

const handset =
  'M 22 16.92 L 22 19.92 A 2 2 0 0 1 19.82 21.92 A 19.79 19.79 0 0 1 11.19 18.85 A 19.5 19.5 0 0 1 5.19 12.85 A 19.79 19.79 0 0 1 2.12 4.18 A 2 2 0 0 1 4.11 2 L 7.11 2 A 2 2 0 0 1 9.11 3.72 A 12.84 12.84 0 0 0 9.81 6.53 A 2 2 0 0 1 9.36 8.64 L 8.09 9.91 A 16 16 0 0 0 14.09 15.91 L 15.36 14.64 A 2 2 0 0 1 17.47 14.19 A 12.84 12.84 0 0 0 20.28 14.89 A 2 2 0 0 1 22 16.92 Z';

export default registerMorpCon(defineMorpCon({
  name: 'call-missed',
  title: 'Missed Call',
  category: 'messaging',
  tier: 'free',
  tags: ['missed call', 'call log', 'unanswered', 'phone', 'notification', 'calls'],
  states: ['idle', 'missed'],
  duration: 520,
  parts: {
    handset: { d: handset, origin: [12, 12] },
    shaft: { d: poly([16, 8], [19, 5], [22, 2]), missed: { d: poly([13.5, 3], [18, 7.5], [22, 3.5]) } },
    head: { d: poly([16, 3], [16, 8], [21, 8]), missed: { d: poly([13.5, 7], [13.5, 3], [17.5, 3]) } },
  },
  transitions: {
    'idle>missed': { handset: { wiggle: 9 }, shaft: { ease: 'outBack' }, head: { ease: 'outBack' } },
    'missed>idle': { shaft: { ease: 'outBack' }, head: { ease: 'outBack' } },
  },
}));
