/** @mc-source  Flash Alert: off ↔ flashing — the phone's corner LED lights and rays burst from it, then keep blinking on and off. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar, rect } from '../shapes.js';

const C = [15.5, 7];
const rays = {};
[-70, -25, 20].forEach((a, i) => {
  const [x1, y1] = polar(C[0], C[1], 2.4, a);
  const [x2, y2] = polar(C[0], C[1], 3.2, a);
  const [x3, y3] = polar(C[0], C[1], 2.6, a);
  const [x4, y4] = polar(C[0], C[1], 5, a);
  rays[`r${i}`] = { d: line(x1, y1, x2, y2), opacity: 0, flashing: { d: line(x3, y3, x4, y4), opacity: 1 } };
});

export default registerMorpCon(defineMorpCon({
  name: 'flash-alert',
  title: 'Flash Alert',
  category: 'inclusive',
  tier: 'paid',
  tags: ['flash alert', 'led', 'deaf', 'notification light', 'visual alert', 'flash'],
  states: ['off', 'flashing'],
  duration: 480,
  parts: {
    phone: { d: rect(3.5, 6, 11.5, 16, 2.5) },
    led: { d: circle(11, 10, 1.4), origin: [11, 10], flashing: { fill: 1 } },
    ...rays,
  },
  transitions: {
    'off>flashing': {
      led: { span: 0.35, pop: 0.3 },
      ...Object.fromEntries(Object.keys(rays).map((k, i) => [k, { delay: 0.2 + i * 0.08, span: 0.6, ease: 'out' }])),
    },
    'flashing>off': { ...Object.fromEntries(Object.keys(rays).map((k) => [k, { span: 0.45 }])), led: { delay: 0.3, span: 0.7 } },
  },
  loops: {
    flashing: (t) => {
      const on = 0.5 + 0.5 * Math.cos(t / 150);
      const o = { led: { opacity: 0.45 + 0.55 * on } };
      for (const k of Object.keys(rays)) o[k] = { opacity: on };
      return o;
    },
  },
}));
