/** @mc-source  Donut: whole ↔ bitten — a bite-shaped notch chomps out of the ring and the sprinkles hop. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line, polar } from '../shapes.js';

const N = 20;
// Outer ring: 20 points from the top; points 1–4 (the upper right) are pulled in for the bite.
const ring = (bite) => blob(Array.from({ length: N }, (_, i) => {
  const dent = { 1: 8.4, 2: 6.4, 3: 6.4, 4: 8.4 }[i];
  return polar(12, 12, bite && dent ? dent : 9.5, -90 + (i * 360) / N);
}));
const sprinkle = (deg, tilt) => {
  const [x, y] = polar(12, 12, 6.3, deg);
  const t = ((deg + tilt) * Math.PI) / 180;
  return line(x - Math.cos(t) * 1.3, y - Math.sin(t) * 1.3, x + Math.cos(t) * 1.3, y + Math.sin(t) * 1.3);
};

export default registerMorpCon(defineMorpCon({
  name: 'donut',
  title: 'Donut',
  category: 'food',
  tier: 'paid',
  tags: ['donut', 'doughnut', 'dessert', 'sweet', 'bakery'],
  states: ['whole', 'bitten'],
  duration: 520,
  parts: {
    ring: { d: ring(false), bitten: { d: ring(true) } },
    hole: { d: circle(12, 12, 2.8) },
    s1: { d: sprinkle(125, 125) },
    s2: { d: sprinkle(205, 70) },
    s3: { d: sprinkle(30, 115) },
  },
  transitions: {
    'whole>bitten': {
      ring: { span: 0.45, ease: 'in' },
      s1: { delay: 0.4, span: 0.6, hop: 1.2 },
      s2: { delay: 0.5, span: 0.5, hop: 1.2 },
      s3: { delay: 0.45, span: 0.55, hop: 1.2 },
    },
    'bitten>whole': {
      ring: { span: 0.6, ease: 'outBack' },
    },
  },
}));
