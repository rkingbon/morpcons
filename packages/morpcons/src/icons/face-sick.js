/** @mc-source  Sick: well ↔ sick — a thermometer slides into the mouth from the side and the eyes droop. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const r2 = (v) => Math.round(v * 100) / 100;
// Two cubic arcs between (cx − w, cy) and (cx + w, cy): `up` lifts the top edge, `down` drops the bottom one.
const lens = (cx, cy, w, up, down = -up, t = 0) => {
  const a = r2(cx - w), b = r2(cx + w), ia = r2(cx - w * (1 - t)), ib = r2(cx + w * (1 - t));
  const top = r2(cy - (up * 4) / 3), bot = r2(cy + (down * 4) / 3);
  return `M ${a} ${r2(cy)} C ${ia} ${top} ${ib} ${top} ${b} ${r2(cy)} C ${ib} ${bot} ${ia} ${bot} ${a} ${r2(cy)} Z`;
};
const dot = (x, y) => lens(x, y, 0.6, 0.6, 0.6);
// Bulb in the mouth, stick out past the cheek; the stick cuts a clean gap through the head line.
const stick = line(11.5, 16, 20.5, 19.5);
const away = { x: 5, y: 2, opacity: 0 };
const inMouth = { x: 0, y: 0, opacity: 1 };

export default registerMorpCon(defineMorpCon({
  name: 'face-sick',
  title: 'Sick',
  category: 'faces',
  tier: 'paid',
  tags: ['sick', 'ill', 'fever', 'unwell', 'flu', 'emoji'],
  states: ['well', 'sick'],
  duration: 560,
  parts: {
    gap: { role: 'mask', d: stick, maskWidth: 2.4, ...away, sick: inMouth },
    head: { d: circle(12, 12, 9), mask: 'gap' },
    eyeL: { d: dot(9, 9.5), fill: 1, sick: { d: lens(9, 10, 1.7, -0.8, 0.8, 0.1) } },
    eyeR: { d: dot(15, 9.5), fill: 1, sick: { d: lens(15, 10, 1.7, -0.8, 0.8, 0.1) } },
    mouth: { d: lens(12, 14.5, 3.5, -1.8, 1.8, 0.3), sick: { d: lens(11, 16, 2.4, 0.3, -0.3, 0.3) } },
    therm: { d: `${stick} ${lens(11.5, 16, 0.9, 0.9, 0.9)}`, fill: 1, ...away, sick: inMouth },
  },
  transitions: {
    'well>sick': {
      mouth: { span: 0.4 },
      therm: { delay: 0.15, span: 0.65, ease: 'out' }, gap: { delay: 0.15, span: 0.65, ease: 'out' },
      eyeL: { delay: 0.5, span: 0.5, ease: 'in' }, eyeR: { delay: 0.5, span: 0.5, ease: 'in' },
    },
    'sick>well': { therm: { span: 0.55, ease: 'in' }, gap: { span: 0.55, ease: 'in' }, eyeL: { delay: 0.2, span: 0.6 }, eyeR: { delay: 0.2, span: 0.6 }, mouth: { delay: 0.4, span: 0.6, ease: 'outBack' } },
  },
}));
