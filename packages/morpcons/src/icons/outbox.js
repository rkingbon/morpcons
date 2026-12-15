/** @mc-source  Outbox: empty ↔ sending — an envelope rises out of the tray while the up-arrow shrinks into a chevron above it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, polygon, rect } from '../shapes.js';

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

const WELL = [[2, 13], [7, 13], [9, 16], [15, 16], [17, 13], [22, 13]];
const BODY = rect(7, 7, 10, 6, 1.2);
const FLAP = poly([7, 8.3], [12, 11], [17, 8.3]);

export default registerMorpCon(defineMorpCon({
  name: 'outbox',
  title: 'Outbox',
  category: 'inbox',
  tier: 'free',
  tags: ['outbox', 'sending', 'queue', 'outgoing', 'mail', 'tray'],
  states: ['empty', 'sending'],
  duration: 620,
  parts: {
    front: { role: 'mask', d: polygon(...WELL, [22, 23], [2, 23]), fill: 1, maskWidth: 2.4 },
    tray: { d: 'M 2 13 L 2 19 A 2 2 0 0 0 4 21 L 20 21 A 2 2 0 0 0 22 19 L 22 13' },
    well: { d: poly(...WELL) },
    shaft: { d: line(12, 11, 12, 3), sending: { d: line(12, 2.5, 12, 2.5), opacity: 0 } },
    head: { d: poly([8.5, 6.5], [12, 3], [15.5, 6.5]), sending: { d: poly([9.5, 4.5], [12, 2], [14.5, 4.5]) } },
    body: { d: tf(BODY, 0, 10), opacity: 0, mask: 'front', sending: { d: BODY, opacity: 1 } },
    flap: { d: tf(FLAP, 0, 10), opacity: 0, mask: 'front', sending: { d: FLAP, opacity: 1 } },
  },
  transitions: {
    'empty>sending': {
      shaft: { span: 0.45 },
      head: { span: 0.5, ease: 'inOut' },
      body: { delay: 0.25, span: 0.75, ease: 'outBack' },
      flap: { delay: 0.25, span: 0.75, ease: 'outBack' },
    },
    'sending>empty': {
      body: { span: 0.6, ease: 'in' },
      flap: { span: 0.6, ease: 'in' },
      shaft: { delay: 0.45, span: 0.55, ease: 'out' },
      head: { delay: 0.4, span: 0.6, ease: 'outBack' },
    },
  },
}));
