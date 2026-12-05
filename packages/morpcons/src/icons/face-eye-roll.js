/** @mc-source  Eye Roll: idle ↔ rolled — both pupils roll up to the top of the eyes and the smile flattens. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const r2 = (v) => Math.round(v * 100) / 100;
// Two cubic arcs between (cx − w, cy) and (cx + w, cy): `up` lifts the top edge, `down` drops the bottom one.
const lens = (cx, cy, w, up, down = -up, t = 0) => {
  const a = r2(cx - w), b = r2(cx + w), ia = r2(cx - w * (1 - t)), ib = r2(cx + w * (1 - t));
  const top = r2(cy - (up * 4) / 3), bot = r2(cy + (down * 4) / 3);
  return `M ${a} ${r2(cy)} C ${ia} ${top} ${ib} ${top} ${b} ${r2(cy)} C ${ib} ${bot} ${ia} ${bot} ${a} ${r2(cy)} Z`;
};
const pupil = (x, y) => lens(x, y, 0.6, 0.6, 0.6);

export default registerMorpCon(defineMorpCon({
  name: 'face-eye-roll',
  title: 'Eye Roll',
  category: 'faces',
  tier: 'paid',
  tags: ['eye roll', 'annoyed', 'whatever', 'sarcasm', 'bored', 'emoji'],
  states: ['idle', 'rolled'],
  duration: 600,
  parts: {
    head: { d: circle(12, 12, 9) },
    eyeL: { d: circle(8.4, 10, 2.6) },
    eyeR: { d: circle(15.6, 10, 2.6) },
    pupilL: { d: pupil(8.4, 10.3), fill: 1, rolled: { d: pupil(8.7, 8.6) } },
    pupilR: { d: pupil(15.6, 10.3), fill: 1, rolled: { d: pupil(15.9, 8.6) } },
    mouth: { d: lens(12, 15, 3.2, -1.6, 1.6, 0.3), rolled: { d: lens(12, 16.2, 2.8, 0, 0, 0.3) } },
  },
  transitions: {
    'idle>rolled': { pupilL: { span: 0.8, ease: 'inOut' }, pupilR: { span: 0.8, ease: 'inOut' }, mouth: { delay: 0.4, span: 0.6 } },
    'rolled>idle': { pupilL: { span: 0.7 }, pupilR: { span: 0.7 }, mouth: { delay: 0.2, span: 0.7, ease: 'outBack' } },
  },
}));
