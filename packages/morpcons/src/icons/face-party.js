/** @mc-source  Party: idle ↔ celebrating — a cone hat drops onto the head and a party horn unrolls from the mouth. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, polygon } from '../shapes.js';

const r2 = (v) => Math.round(v * 100) / 100;
// Two cubic arcs between (cx − w, cy) and (cx + w, cy): `up` lifts the top edge, `down` drops the bottom one.
const lens = (cx, cy, w, up, down = -up, t = 0) => {
  const a = r2(cx - w), b = r2(cx + w), ia = r2(cx - w * (1 - t)), ib = r2(cx + w * (1 - t));
  const top = r2(cy - (up * 4) / 3), bot = r2(cy + (down * 4) / 3);
  return `M ${a} ${r2(cy)} C ${ia} ${top} ${ib} ${top} ${b} ${r2(cy)} C ${ib} ${bot} ${ia} ${bot} ${a} ${r2(cy)} Z`;
};
const dot = (x, y) => lens(x, y, 0.6, 0.6, 0.6);
const hatPath = polygon([5.8, 8.2], [9.5, 1.8], [13.6, 7.6]);
const horn = 'M 11 17.6 L 18 15.6 M 18 15.6 L 21.6 13 L 21.6 18.4 Z';

export default registerMorpCon(defineMorpCon({
  name: 'face-party',
  title: 'Party Face',
  category: 'faces',
  tier: 'paid',
  tags: ['party', 'celebrate', 'birthday', 'festive', 'fun', 'emoji'],
  states: ['idle', 'celebrating'],
  duration: 600,
  parts: {
    cut: { role: 'mask', d: `${hatPath} ${horn}`, fill: 1, maskWidth: 2.2, opacity: 0, celebrating: { opacity: 1 } },
    head: { d: circle(10, 14.5, 7.5), mask: 'cut' },
    eyeL: { d: dot(7.5, 13), fill: 1, celebrating: { d: lens(7.3, 13.4, 1.5, 1, -1, 0.15) } },
    eyeR: { d: dot(12.5, 13), fill: 1, celebrating: { d: lens(12.7, 13.4, 1.5, 1, -1, 0.15) } },
    mouth: { d: lens(10, 16.5, 2.8, -1.5, 1.5, 0.3), celebrating: { d: lens(10.4, 17.6, 0.9, 0.9, 0.9) } },
    hat: { d: hatPath, opacity: 0, y: -5, celebrating: { opacity: 1, y: 0 } },
    horn: { d: horn, draw: 0, celebrating: { draw: 1 } },
  },
  transitions: {
    'idle>celebrating': {
      hat: { span: 0.55, ease: 'outBack' }, cut: { delay: 0.45, span: 0.1 },
      eyeL: { delay: 0.2, span: 0.4 }, eyeR: { delay: 0.2, span: 0.4 },
      mouth: { delay: 0.35, span: 0.3 },
      horn: { delay: 0.5, span: 0.5, ease: 'out' },
    },
    'celebrating>idle': { horn: { span: 0.4 }, cut: { span: 0.1 }, hat: { delay: 0.2, span: 0.6, ease: 'in' }, eyeL: { delay: 0.3, span: 0.5 }, eyeR: { delay: 0.3, span: 0.5 }, mouth: { delay: 0.4, span: 0.6 } },
  },
}));
