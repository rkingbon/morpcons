/** @mc-source  Pleading: idle → pleading — the eyes swell into big shiny rings, the brows lift in the middle and the smile shrinks to a wobbly pout. */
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
  name: 'face-pleading',
  title: 'Pleading',
  category: 'faces',
  tier: 'paid',
  tags: ['pleading', 'puppy eyes', 'please', 'beg', 'cute', 'emoji'],
  states: ['idle', 'pleading'],
  duration: 600,
  parts: {
    head: { d: circle(12, 12, 9) },
    shine: { role: 'mask', d: `${circle(9.4, 10.1, 0.1)} ${circle(16, 10.1, 0.1)}`, fill: 1, maskWidth: 0.6, opacity: 0, pleading: { d: `${circle(9.5, 10, 0.45)} ${circle(16.1, 10, 0.45)}`, opacity: 1 } },
    eyeL: { d: circle(8.7, 10.5, 0.6), fill: 1, mask: 'shine', pleading: { d: circle(8.7, 10.9, 2.1) } },
    eyeR: { d: circle(15.3, 10.5, 0.6), fill: 1, mask: 'shine', pleading: { d: circle(15.3, 10.9, 2.1) } },
    browL: { d: line(6.8, 6.6, 9.8, 6.6), draw: 0, pleading: { d: line(6.8, 7.2, 9.6, 6.1), draw: 1 } },
    browR: { d: line(17.2, 6.6, 14.2, 6.6), draw: 0, pleading: { d: line(17.2, 7.2, 14.4, 6.1), draw: 1 } },
    mouth: { d: lens(12, 14.5, 4, -2.2, 2.2, 0.3), pleading: { d: lens(12, 16.6, 1.8, 0.7, -0.7, 0.2) } },
  },
  transitions: {
    'idle>pleading': {
      eyeL: { span: 0.6, ease: 'outBack' }, eyeR: { span: 0.6, ease: 'outBack' }, shine: { delay: 0.3, span: 0.5, ease: 'outBack' },
      browL: { delay: 0.35, span: 0.5, ease: 'out' }, browR: { delay: 0.35, span: 0.5, ease: 'out' },
      mouth: { delay: 0.25, span: 0.55, wiggle: 0 },
    },
    'pleading>idle': { browL: { span: 0.35 }, browR: { span: 0.35 }, shine: { span: 0.3 }, eyeL: { delay: 0.15, span: 0.55 }, eyeR: { delay: 0.15, span: 0.55 }, mouth: { delay: 0.3, span: 0.6, ease: 'outBack' } },
  },
}));
