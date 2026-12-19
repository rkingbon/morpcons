/** @mc-source  Cookie Consent: idle ↔ accepted — the bite in the cookie snaps wider, the chips pop, and a check appears in the bite. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc as arcPath, circle, poly, polar } from '../shapes.js';

const C = [11.5, 12.5];
const R = 9;
const outline = (a0, a1, br) => {
  const [x, y] = polar(C[0], C[1], R, a0);
  return `${arcPath(C[0], C[1], R, a0, a1)} A ${br} ${br} 0 0 0 ${x} ${y}`;
};
const chip = (x, y) => ({ d: circle(x, y, 0.9), fill: 1, origin: [x, y] });

export default registerMorpCon(defineMorpCon({
  name: 'cookie-consent',
  title: 'Cookie Consent',
  category: 'privacy',
  tier: 'free',
  tags: ['cookie', 'consent', 'gdpr', 'tracking', 'banner', 'web privacy'],
  states: ['idle', 'accepted'],
  duration: 640,
  parts: {
    body: { d: outline(-20, 290, 4.2), accepted: { d: outline(5, 265, 6.2) } },
    c1: chip(7, 13),
    c2: chip(10.5, 8.5),
    c3: chip(11, 17.5),
    c4: chip(15.5, 15.5),
    check: { d: poly([15.5, 6], [17.6, 8.1], [21.2, 4.3]), draw: 0, accepted: { draw: 1 } },
  },
  transitions: {
    'idle>accepted': {
      body: { span: 0.45, ease: 'outBack' },
      c1: { pop: 0.35, span: 0.5 }, c2: { delay: 0.08, pop: 0.35, span: 0.5 }, c3: { delay: 0.16, pop: 0.35, span: 0.5 }, c4: { delay: 0.24, pop: 0.35, span: 0.5 },
      check: { delay: 0.45, span: 0.55, ease: 'out' },
    },
    'accepted>idle': { check: { span: 0.35 }, body: { delay: 0.25, span: 0.6 } },
  },
}));
