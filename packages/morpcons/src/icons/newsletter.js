/** @mc-source  Newsletter: unsubscribed ↔ subscribed — the news page slides into the envelope, the flap closes and a check badge pops on. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, polygon, rect } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
// Masks live in a part's own coordinate space, so masked parts move by morphing `d`
// (translate dx/dy, scale s and rotate r° about o) instead of by transforms.
const tf = (d, dx, dy, s = 1, r = 0, o = [12, 12]) => {
  const c = Math.cos((r * Math.PI) / 180);
  const n = Math.sin((r * Math.PI) / 180);
  return d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, a, b) => {
    const x = (a - o[0]) * s;
    const y = (b - o[1]) * s;
    return `${f(o[0] + x * c - y * n + dx)} ${f(o[1] + x * n + y * c + dy)}`;
  });
};

const B = [18, 17];
const pop = { origin: B, opacity: 0, scale: 0.3, subscribed: { opacity: 1, scale: 1 } };
const sink = (d) => ({ d, mask: 'pocket', subscribed: { d: tf(d, 0, 9), opacity: 0 } });

export default registerMorpCon(defineMorpCon({
  name: 'newsletter',
  title: 'Newsletter',
  category: 'inbox',
  tier: 'free',
  tags: ['newsletter', 'subscribe', 'email list', 'digest', 'news', 'updates'],
  states: ['unsubscribed', 'subscribed'],
  duration: 680,
  parts: {
    pocket: { role: 'mask', d: polygon([2, 10], [12, 15], [22, 10], [22, 22], [2, 22]), fill: 1, maskWidth: 2.4 },
    badge: { role: 'mask', d: circle(B[0], B[1], 4), fill: 1, maskWidth: 2.4, ...pop },
    page: sink(poly([6, 12], [6, 3], [18, 3], [18, 12])),
    head: { ...sink(rect(9, 5.5, 6, 1.5, 0.3)), fill: 1 },
    txt: sink(line(8.5, 10, 15.5, 10)),
    body: { d: 'M 2 10 L 2 19 A 2 2 0 0 0 4 21 L 20 21 A 2 2 0 0 0 22 19 L 22 10', mask: 'badge' },
    flap: { d: poly([2, 10], [12, 15], [22, 10]), mask: 'badge', subscribed: { d: poly([2, 10], [12, 16.5], [22, 10]) } },
    lid: { d: line(2, 10, 22, 10), draw: 0, subscribed: { draw: 1 }, mask: 'badge' },
    ring: { d: circle(B[0], B[1], 4), ...pop },
    tick: { d: poly([16.2, 17], [17.5, 18.3], [20, 15.8]), draw: 0, subscribed: { draw: 1 } },
  },
  timing: {
    page: { span: 0.55, ease: 'in' },
    head: { span: 0.55, ease: 'in' },
    txt: { span: 0.55, ease: 'in' },
    flap: { delay: 0.4, span: 0.4 },
    lid: { delay: 0.4, span: 0.4 },
    badge: { delay: 0.55, span: 0.45, ease: 'outBack' },
    ring: { delay: 0.55, span: 0.45, ease: 'outBack' },
    tick: { delay: 0.75, span: 0.25 },
  },
}));
