/** @mc-source  Color Wheel: idle ↔ picking — the picker dot orbits the segmented hue wheel, lands on a new hue and the centre fills with it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, polar } from '../shapes.js';

const R = 7.5;
const segs = {};
for (let i = 0; i < 6; i++) {
  const a = -60 + i * 60;
  segs[`s${i}`] = { d: arc(12, 12, R, a + 7, a + 53), mask: 'cut' };
}
const [mx, my] = polar(12, 12, R, -90);
const picker = circle(mx, my, 1.8);

export default registerMorpCon(defineMorpCon({
  name: 'color-wheel',
  title: 'Color Wheel',
  category: 'creative',
  tier: 'paid',
  tags: ['color', 'wheel', 'hue', 'picker'],
  states: ['idle', 'picking'],
  duration: 650,
  parts: {
    // the picker cuts a clean gap out of the hue ring wherever it sits
    cut: { role: 'mask', d: picker, fill: 1, maskWidth: 1.6, origin: [12, 12], picking: { rotate: 240 } },
    ...segs,
    hub: { d: circle(12, 12, 2.5), origin: [12, 12], picking: { fill: 1 } },
    marker: { d: picker, fill: 1, origin: [12, 12], picking: { rotate: 240 } },
  },
  transitions: {
    'idle>picking': {
      marker: { span: 0.75, ease: 'inOut' },
      cut: { span: 0.75, ease: 'inOut' },
      hub: { delay: 0.65, span: 0.35, ease: 'out', pop: 0.25 },
    },
    'picking>idle': {
      hub: { span: 0.35 },
      marker: { delay: 0.15, span: 0.85, ease: 'inOut' },
      cut: { delay: 0.15, span: 0.85, ease: 'inOut' },
    },
  },
}));
