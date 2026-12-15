/** @mc-source  Storm Warning: idle ↔ alert — the cloud draws back as a warning triangle pops up over its corner and the exclamation blinks. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polygon } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
const cloud = (ox, oy, s) => {
  const P = (x, y) => `${f(ox + x * s)} ${f(oy + y * s)}`, r = (v) => f(v * s);
  return `M ${P(17.5, 19)} L ${P(9, 19)} A ${r(7)} ${r(7)} 0 1 1 ${P(15.71, 10)} L ${P(17.5, 10)} A ${r(4.5)} ${r(4.5)} 0 1 1 ${P(17.5, 19)} Z`;
};
const TRI = polygon([17, 10.5], [22, 20], [12, 20]);
const T0 = [17, 16.5];
const pop = { origin: T0, scale: 0, opacity: 0, alert: { scale: 1, opacity: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'storm-warning',
  title: 'Storm Warning',
  category: 'sky',
  tier: 'paid',
  tags: ['storm', 'warning', 'severe', 'alert', 'weather'],
  states: ['idle', 'alert'],
  duration: 600,
  parts: {
    gap: { role: 'mask', d: TRI, fill: 1, maskWidth: 2.4, ...pop },
    cloud: { d: cloud(0, 0, 1), mask: 'gap', alert: { d: cloud(0.4, -1.6, 0.8) } },
    tri: { d: TRI, ...pop },
    bang: { d: line(17, 14, 17, 16.2), ...pop },
    dot: { d: circle(17, 18.2, 0.25), ...pop },
  },
  transitions: {
    'idle>alert': {
      cloud: { span: 0.5 },
      gap: { delay: 0.25, span: 0.75, ease: 'outBack' },
      tri: { delay: 0.25, span: 0.75, ease: 'outBack' },
      bang: { delay: 0.4, span: 0.6, ease: 'outBack' },
      dot: { delay: 0.45, span: 0.55, ease: 'outBack' },
    },
    'alert>idle': {
      gap: { span: 0.5, ease: 'in' }, tri: { span: 0.5, ease: 'in' }, bang: { span: 0.4, ease: 'in' }, dot: { span: 0.4, ease: 'in' },
      cloud: { delay: 0.3, span: 0.7 },
    },
  },
  loops: {
    alert: (t) => {
      const on = 0.25 + 0.75 * (0.5 + 0.5 * Math.cos(t / 260));
      return { bang: { opacity: on }, dot: { opacity: on } };
    },
  },
}));
