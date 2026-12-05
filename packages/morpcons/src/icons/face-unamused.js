/** @mc-source  Unamused: idle ↔ unamused — heavy lids drop over pupils that slide aside, and the mouth sets flat. */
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

export default registerMorpCon(defineMorpCon({
  name: 'face-unamused',
  title: 'Unamused',
  category: 'faces',
  tier: 'paid',
  tags: ['unamused', 'meh', 'bored', 'unimpressed', 'annoyed', 'emoji'],
  states: ['idle', 'unamused'],
  duration: 520,
  parts: {
    head: { d: circle(12, 12, 9) },
    lidL: { d: line(9, 8.6, 9, 8.6), opacity: 0, unamused: { d: line(6.8, 8.6, 10.8, 8.6), opacity: 1 } },
    lidR: { d: line(15, 8.6, 15, 8.6), opacity: 0, unamused: { d: line(13.2, 8.6, 17.2, 8.6), opacity: 1 } },
    eyeL: { d: dot(9, 9.5), fill: 1, unamused: { d: lens(9.8, 9.6, 1, 0, 0.9) } },
    eyeR: { d: dot(15, 9.5), fill: 1, unamused: { d: lens(16.2, 9.6, 1, 0, 0.9) } },
    mouth: { d: lens(12, 14.2, 3.8, -2, 2, 0.3), unamused: { d: lens(12, 16, 3, 0.35, -0.35, 0.3) } },
  },
  transitions: {
    'idle>unamused': {
      lidL: { span: 0.5, ease: 'out' }, lidR: { span: 0.5, ease: 'out' },
      eyeL: { delay: 0.2, span: 0.7 }, eyeR: { delay: 0.2, span: 0.7 },
      mouth: { delay: 0.3, span: 0.7 },
    },
    'unamused>idle': { eyeL: { span: 0.6 }, eyeR: { span: 0.6 }, lidL: { delay: 0.2, span: 0.5 }, lidR: { delay: 0.2, span: 0.5 }, mouth: { delay: 0.2, span: 0.8, ease: 'outBack' } },
  },
}));
