/** @mc-source  Volunteer: idle ↔ helping — the person's arm rises overhead, lifting a small heart in the palm. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

const heart = (cx, ty, s) => {
  const p = (x, y) => `${(cx + x * s).toFixed(2)} ${(ty + y * s).toFixed(2)}`;
  return `M ${p(0, 0)} C ${p(-0.9, -0.6)} ${p(-1.15, -1.6)} ${p(-0.5, -1.7)} C ${p(-0.2, -1.75)} ${p(0, -1.45)} ${p(0, -1.25)} C ${p(0, -1.45)} ${p(0.2, -1.75)} ${p(0.5, -1.7)} C ${p(1.15, -1.6)} ${p(0.9, -0.6)} ${p(0, 0)} Z`;
};

export default registerMorpCon(defineMorpCon({
  name: 'volunteer',
  title: 'Volunteer',
  category: 'people',
  tier: 'paid',
  tags: ['volunteer', 'help', 'charity', 'give back', 'nonprofit', 'community'],
  states: ['idle', 'helping'],
  duration: 640,
  parts: {
    head: { d: circle(8, 9, 3.5) },
    body: { d: 'M 2 21 L 2 20 A 4 4 0 0 1 6 16 L 10 16 A 4 4 0 0 1 14 20 L 14 21' },
    arm: { d: poly([12, 16.6], [17, 15.5]), helping: { d: poly([12, 16.6], [17, 8.5]) } },
    heart: { d: heart(17.5, 14.8, 2.2), helping: { d: heart(17.5, 7.8, 2.2), fill: 1 } },
  },
  timing: {
    arm: { span: 0.75, ease: 'outBack' },
    heart: { span: 0.75, ease: 'outBack' },
  },
}));
