/** @mc-source  Dizzy: idle ↔ dizzy — the eye dots spin open into crosses and two small stars circle above the head. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, sparkle } from '../shapes.js';

const r2 = (v) => Math.round(v * 100) / 100;
// Two cubic arcs between (cx − w, cy) and (cx + w, cy): `up` lifts the top edge, `down` drops the bottom one.
const lens = (cx, cy, w, up, down = -up, t = 0) => {
  const a = r2(cx - w), b = r2(cx + w), ia = r2(cx - w * (1 - t)), ib = r2(cx + w * (1 - t));
  const top = r2(cy - (up * 4) / 3), bot = r2(cy + (down * 4) / 3);
  return `M ${a} ${r2(cy)} C ${ia} ${top} ${ib} ${top} ${b} ${r2(cy)} C ${ib} ${bot} ${ia} ${bot} ${a} ${r2(cy)} Z`;
};
// X eyes: two crossing strokes; at zero length their round caps read as a plain eye dot.
const ex = (x, y, r) => `M ${x - r} ${y - r} L ${x + r} ${y + r} M ${x + r} ${y - r} L ${x - r} ${y + r}`;
const C = [12, 14.5];
const orbit = (t, phase) => {
  const a = t / 520 + phase;
  return { x: 5.5 * Math.cos(a) - 5.5 * Math.cos(phase), y: 1.2 * Math.sin(a) - 1.2 * Math.sin(phase), opacity: Math.sin(a) < 0 ? 0.45 : 1 };
};

export default registerMorpCon(defineMorpCon({
  name: 'face-dizzy',
  title: 'Dizzy',
  category: 'faces',
  tier: 'paid',
  tags: ['dizzy', 'spinning', 'woozy', 'confused', 'stunned', 'emoji'],
  states: ['idle', 'dizzy'],
  duration: 600,
  parts: {
    head: { d: circle(C[0], C[1], 7.5) },
    eyeL: { d: ex(9.2, 12.8, 0), origin: [9.2, 12.8], dizzy: { d: ex(9.2, 12.8, 1.5), rotate: 180 } },
    eyeR: { d: ex(14.8, 12.8, 0), origin: [14.8, 12.8], dizzy: { d: ex(14.8, 12.8, 1.5), rotate: 180 } },
    mouth: {
      d: 'M 9 16.5 C 9.8 17.8 10.9 18.4 12 18.4 C 13.1 18.4 14.2 17.8 15 16.5',
      dizzy: { d: 'M 9 17.6 C 9.8 16.6 10.9 16.6 12 17.6 C 13.1 18.6 14.2 18.6 15 17.6' },
    },
    starA: { d: sparkle(6.5, 3.5, 1.6, 0.55), fill: 1, opacity: 0, scale: 0.2, origin: [6.5, 3.5], dizzy: { opacity: 1, scale: 1 } },
    starB: { d: sparkle(17.5, 3.5, 1.6, 0.55), fill: 1, opacity: 0, scale: 0.2, origin: [17.5, 3.5], dizzy: { opacity: 1, scale: 1 } },
  },
  loops: {
    dizzy: (t) => ({ starA: orbit(t, Math.PI), starB: orbit(t, 0) }),
  },
  transitions: {
    'idle>dizzy': {
      eyeL: { span: 0.7, ease: 'out', }, eyeR: { span: 0.7, ease: 'out', },
      mouth: { delay: 0.2, span: 0.6 },
      starA: { delay: 0.4, span: 0.6, ease: 'outBack' }, starB: { delay: 0.5, span: 0.5, ease: 'outBack' },
    },
    'dizzy>idle': { starA: { span: 0.4 }, starB: { span: 0.4 }, eyeL: { delay: 0.2, span: 0.7 }, eyeR: { delay: 0.2, span: 0.7 }, mouth: { delay: 0.3, span: 0.7 } },
  },
}));
