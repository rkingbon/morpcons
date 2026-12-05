/** @mc-source  Cloudy Night: clear ↔ cloudy — the moon rises a little as a cloud drifts in from the right and covers its lower half. */
import { defineMorpCon, registerMorpCon } from '../core.js';

const f = (n) => Math.round(n * 1000) / 1000;
const cloud = (ox, oy, s) => {
  const P = (x, y) => `${f(ox + x * s)} ${f(oy + y * s)}`, r = (v) => f(v * s);
  return `M ${P(17.5, 19)} L ${P(9, 19)} A ${r(7)} ${r(7)} 0 1 1 ${P(15.71, 10)} L ${P(17.5, 10)} A ${r(4.5)} ${r(4.5)} 0 1 1 ${P(17.5, 19)} Z`;
};
const moon = (cx, cy, R) =>
  `M ${f(cx)} ${f(cy - R)} A ${f(R * 2 / 3)} ${f(R * 2 / 3)} 0 0 0 ${f(cx + R)} ${f(cy)} A ${f(R)} ${f(R)} 0 1 1 ${f(cx)} ${f(cy - R)} Z`;
const CLOUD = cloud(6.4, 7.5, 0.72);

export default registerMorpCon(defineMorpCon({
  name: 'cloud-night',
  title: 'Cloudy Night',
  category: 'sky',
  tier: 'paid',
  tags: ['night', 'cloud', 'moon', 'cloudy', 'weather'],
  states: ['clear', 'cloudy'],
  duration: 620,
  parts: {
    cut: { role: 'mask', d: CLOUD, fill: 1, maskWidth: 2.2, x: 10, opacity: 0, cloudy: { x: 0, opacity: 1 } },
    moon: { d: moon(12, 12, 8.5), mask: 'cut', cloudy: { d: moon(9.5, 9.5, 7) } },
    cloud: { d: CLOUD, x: 10, opacity: 0, cloudy: { x: 0, opacity: 1 } },
  },
  transitions: {
    'clear>cloudy': { moon: { span: 0.6 }, cut: { delay: 0.25, span: 0.75, ease: 'out' }, cloud: { delay: 0.25, span: 0.75, ease: 'out' } },
    'cloudy>clear': { cut: { span: 0.6, ease: 'in' }, cloud: { span: 0.6, ease: 'in' }, moon: { delay: 0.3, span: 0.7, ease: 'outBack' } },
  },
  loops: {
    cloudy: (t) => { const x = 0.5 * Math.sin(t / 1100); return { cut: { x }, cloud: { x } }; },
  },
}));
