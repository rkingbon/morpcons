/** @mc-source  Daylight Saving: standard ↔ dst — a sun rises from behind the clock and the hour hand jumps forward one hour. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar } from '../shapes.js';

const C = [14, 14];
const S = [7.5, 7.5];
const ray = (deg) => {
  const [x1, y1] = polar(S[0], S[1], 4, deg);
  const [x2, y2] = polar(S[0], S[1], 5.4, deg);
  const [hx, hy] = polar(13, 13, 1, deg);
  return { d: line(hx, hy, hx, hy), dst: { d: line(x1, y1, x2, y2) }, mask: 'm', opacity: 0 };
};

export default registerMorpCon(defineMorpCon({
  name: 'daylight-saving',
  title: 'Daylight Saving',
  category: 'time',
  tier: 'paid',
  tags: ['daylight saving', 'dst', 'clock change', 'summer time', 'spring forward'],
  states: ['standard', 'dst'],
  duration: 700,
  parts: {
    m: { role: 'mask', d: circle(14, 14, 7), fill: 1, maskWidth: 2.4 },
    sun: { d: circle(12.5, 12.5, 2.5), mask: 'm', dst: { d: circle(7.5, 7.5, 2.8) } },
    r1: { ...ray(180), dst: { ...ray(180).dst, opacity: 1 } },
    r2: { ...ray(225), dst: { ...ray(225).dst, opacity: 1 } },
    r3: { ...ray(270), dst: { ...ray(270).dst, opacity: 1 } },
    face: { d: circle(14, 14, 7) },
    minute: { d: line(14, 14, 14, 9.5) },
    hour: { d: line(14, 14, 17, 14), origin: C, dst: { rotate: 30 } },
  },
  timing: {
    sun: { span: 0.6, ease: 'out' },
    r1: { delay: 0.35, span: 0.5, ease: 'out' },
    r2: { delay: 0.42, span: 0.5, ease: 'out' },
    r3: { delay: 0.5, span: 0.5, ease: 'out' },
    hour: { delay: 0.55, span: 0.45, ease: 'spring' },
  },
  transitions: {
    'dst>standard': { r1: { delay: 0, span: 0.4 }, r2: { delay: 0, span: 0.4 }, r3: { delay: 0, span: 0.4 }, sun: { delay: 0.2, span: 0.8, ease: 'inOut' }, hour: { delay: 0, span: 0.5, ease: 'outBack' } },
  },
}));
