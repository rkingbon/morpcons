/** @mc-source  Headset: idle ↔ talking — the mic boom swings down from beside the band to the mouth and its tip blinks. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, rect } from '../shapes.js';

const band = 'M 5 12.5 L 5 12 A 7 7 0 0 1 19 12 L 19 12.5';
const pivot = [19, 16];
const up = { rotate: 35 };

export default registerMorpCon(defineMorpCon({
  name: 'headset',
  title: 'Headset',
  category: 'hardware',
  tier: 'paid',
  tags: ['headset', 'support', 'call center', 'mic', 'gaming', 'headphones'],
  states: ['idle', 'talking'],
  duration: 560,
  parts: {
    band: { d: band },
    cupL: { d: rect(3, 12.5, 4, 6.5, 1.5) },
    cupR: { d: rect(17, 12.5, 4, 6.5, 1.5) },
    boom: { d: 'M 19 19 C 19 20.5 17.5 21 15 21', origin: pivot, ...up, talking: { rotate: 0 } },
    mic: { d: circle(13, 21, 1), origin: pivot, ...up, talking: { rotate: 0, fill: 1 } },
  },
  transitions: {
    'idle>talking': { boom: { span: 0.85, ease: 'outBack' }, mic: { span: 0.85, ease: 'outBack' } },
    'talking>idle': { boom: { span: 0.8, ease: 'inOut' }, mic: { span: 0.8, ease: 'inOut' } },
  },
  loops: {
    talking: (t) => ({ mic: { opacity: 0.55 + 0.45 * Math.cos(t / 230) } }),
  },
}));
