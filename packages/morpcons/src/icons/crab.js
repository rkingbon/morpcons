/** @mc-source  Crab: idle ↔ pinching — both claws spread wide and snap shut while the body shifts sideways. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line, polar } from '../shapes.js';

const body = blob([[12, 11.4], [16.4, 12.2], [19, 15], [16.6, 18.4], [12, 19], [7.4, 18.4], [5, 15], [7.6, 12.2]]);
const legs = `${line(5.4, 16, 2.8, 17.4)} ${line(6.6, 18, 4.6, 20.6)} ${line(18.6, 16, 21.2, 17.4)} ${line(17.4, 18, 19.4, 20.6)}`;
// Pincer: a "C" around (cx, cy) with the opening toward `facing` (deg); g = half opening in degrees.
const claw = (cx, cy, facing, g) => {
  const pts = Array.from({ length: 6 }, (_, i) => polar(cx, cy, 3.2, facing + g + (i * (360 - 2 * g)) / 5));
  return blob(pts, { closed: false });
};

export default registerMorpCon(defineMorpCon({
  name: 'crab',
  title: 'Crab',
  category: 'creatures',
  tier: 'paid',
  tags: ['crab', 'beach', 'claw', 'seafood', 'sea'],
  states: ['idle', 'pinching'],
  duration: 480,
  parts: {
    body: { d: body },
    eyeL: { d: circle(10, 15, 0.9), fill: 1 },
    eyeR: { d: circle(14, 15, 0.9), fill: 1 },
    legs: { d: legs },
    armL: { d: line(8.4, 12.8, 6.2, 9.4) },
    armR: { d: line(15.6, 12.8, 17.8, 9.4) },
    clawL: { d: claw(5.4, 6, -60, 18), pinching: { d: claw(5.4, 6, -60, 52) } },
    clawR: { d: claw(18.6, 6, -120, 18), pinching: { d: claw(18.6, 6, -120, 52) } },
  },
  transitions: {
    'idle>pinching': {
      clawL: { span: 0.8, ease: 'outBack' },
      clawR: { delay: 0.1, span: 0.9, ease: 'outBack' },
    },
    'pinching>idle': {
      clawL: { span: 0.6, ease: 'outBack' },
      clawR: { delay: 0.1, span: 0.6, ease: 'outBack' },
    },
  },
  loops: {
    pinching: (t) => {
      const k = Math.max(0, Math.sin(t / 170));
      return { clawL: { scale: 1 - k * 0.12 }, clawR: { scale: 1 - k * 0.12 } };
    },
  },
}));
