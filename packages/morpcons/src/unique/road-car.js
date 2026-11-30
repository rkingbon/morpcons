/** @mc-source  Road → Car — the lane markings roll away and the road's outline reshapes into a car driving off. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob, circle, line, poly, resample } from '../shapes.js';

// Car seen from the side, facing right: cabin on top, hood at the front. 14 points.
const car = resample([
  [8.6, 7.5, 0.4], [15, 7.5, 0.4], [17.8, 11.4, 0.3], [20.3, 12.3, 0.6], [21.2, 14.4, 0.6], [21.2, 16.8, 0.3],
  [12, 16.8, 0], [2.8, 16.8, 0.3], [2.8, 13.6, 0.6], [3.6, 12, 0.6], [6, 11.4, 0.3],
], 14);
// Road vanishing to the horizon: a tall trapezoid with the same 14 points, lined up with the car.
const road = align(resample([[10.3, 3, 0], [13.7, 3, 0], [21, 21, 0], [3, 21, 0]], 14), car);

const wheels = (r) => `${circle(6.8, 17, r)} ${circle(17.2, 17, r)}`;

export default registerMorpCon(defineMorpCon({
  name: 'road-car',
  title: 'Road to Car',
  category: 'travel',
  tier: 'paid',
  tags: ['road', 'car', 'drive', 'driving', 'trip', 'route', 'commute', 'travel', 'transport'],
  states: ['road', 'driving'],
  duration: 680,
  parts: {
    gap: { role: 'mask', d: wheels(2), fill: 1, maskWidth: 1.3, opacity: 0, driving: { opacity: 1 } },
    body: { d: blob(road), mask: 'gap', driving: { d: blob(car) } },
    cabin: { d: poly([7.4, 11.4], [9.6, 9.6], [14.2, 9.6], [16, 11.4]), draw: 0, driving: { draw: 1 } },
    dash1: { d: line(12, 5.5, 12, 7.5), driving: { draw: 0, opacity: 0 } },
    dash2: { d: line(12, 10.5, 12, 13), driving: { draw: 0, opacity: 0 } },
    dash3: { d: line(12, 16, 12, 19.5), driving: { draw: 0, opacity: 0 } },
    wheels: { d: wheels(2), origin: [12, 17], scale: 0, opacity: 0, driving: { scale: 1, opacity: 1 } },
  },
  transitions: {
    'road>driving': {
      dash3: { span: 0.25 },
      dash2: { delay: 0.08, span: 0.25 },
      dash1: { delay: 0.16, span: 0.25 },
      body: { delay: 0.15, span: 0.7, ease: 'inOut' },
      gap: { delay: 0.6, span: 0.2 },
      wheels: { delay: 0.6, span: 0.4, ease: 'outBack' },
      cabin: { delay: 0.65, span: 0.35, ease: 'out' },
    },
    'driving>road': {
      cabin: { span: 0.25 },
      wheels: { span: 0.25 },
      gap: { span: 0.2 },
      body: { delay: 0.15, span: 0.7, ease: 'inOut' },
      dash1: { delay: 0.6, span: 0.25 },
      dash2: { delay: 0.68, span: 0.25 },
      dash3: { delay: 0.75, span: 0.25 },
    },
  },
  loops: {
    driving: (t) => {
      const y = Math.abs(Math.sin(t / 160)) * -0.35;
      return { body: { y }, cabin: { y } };
    },
  },
}));
