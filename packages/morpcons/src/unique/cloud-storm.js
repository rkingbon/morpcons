/** @mc-source  Cloud → Storm — the cloud swells into a heavy thunderhead, rumbles, and a lightning bolt cracks out of its belly. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line, poly } from '../shapes.js';

// Fluffy cloud, centered. Clockwise from the bottom-left.
const cloud = [
  [7, 17.5, 0.4], [3.6, 14.9], [4.6, 11.5], [7.6, 10.5, 0.25], [9.2, 7.7], [12.4, 6.5], [15.4, 7.9],
  [16.4, 10.5, 0.25], [19.3, 11.7], [20.4, 14.9], [17.6, 17.5, 0.4],
];
// Thunderhead: higher, wider, heavier bumps, flat belly.
const storm = [
  [5.6, 15, 0.3], [2.6, 12.4], [3.6, 8.8], [6.6, 7.8, 0.25], [8.4, 4.6], [12.2, 3], [15.8, 4.8],
  [17, 7.6, 0.25], [20.2, 8.8], [21.4, 12.2], [18.6, 15, 0.3],
];
const bolt = poly([13.6, 11.2], [10, 16.6], [14.2, 16.6], [10.8, 21.8]);

export default registerMorpCon(defineMorpCon({
  name: 'cloud-storm',
  title: 'Cloud to Storm',
  category: 'weather',
  tier: 'paid',
  tags: ['cloud', 'storm', 'lightning', 'thunder', 'weather', 'thunderstorm', 'bolt', 'forecast', 'alert'],
  states: ['cloud', 'storm'],
  duration: 680,
  parts: {
    // the bolt cuts a gap where it crosses the cloud's belly (a short stroke along its first segment)
    gap: { role: 'mask', d: line(12.6, 12.4, 10.4, 16), maskWidth: 2.4, draw: 0, storm: { draw: 1 } },
    cloud: { d: blob(cloud), mask: 'gap', storm: { d: blob(storm) } },
    bolt: { d: bolt, draw: 0, storm: { draw: 1 } },
  },
  transitions: {
    'cloud>storm': {
      cloud: { span: 0.6, ease: 'inOut', shake: 0.7 },
      gap: { delay: 0.6, span: 0.15, ease: 'in' },
      bolt: { delay: 0.58, span: 0.3, ease: 'in' },
    },
    'storm>cloud': {
      bolt: { span: 0.3, ease: 'out' },
      gap: { span: 0.3, ease: 'out' },
      cloud: { delay: 0.2, span: 0.8, ease: 'inOut' },
    },
  },
  loops: {
    // a quick double flicker every few seconds
    storm: (t) => {
      const p = t % 3200;
      const off = (p > 2600 && p < 2680) || (p > 2760 && p < 2820);
      return { bolt: { opacity: off ? 0.25 : 1 } };
    },
  },
}));
