/** @mc-source  Hand Truck: upright ↔ tilted — the dolly tips back on its wheel, the stacked boxes leaning onto the frame. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const tip = (d, extra = {}) => ({ d, origin: [16.5, 19.5], tilted: { rotate: 18 }, ...extra });

export default registerMorpCon(defineMorpCon({
  name: 'hand-truck',
  title: 'Hand Truck',
  category: 'shipping',
  tier: 'paid',
  tags: ['hand truck', 'dolly', 'moving', 'trolley', 'carry'],
  states: ['upright', 'tilted'],
  duration: 600,
  parts: {
    frame: tip(poly([18.5, 3], [15, 3], [15, 20.5])),
    toe: tip(line(4.5, 20.5, 15, 20.5)),
    boxA: tip(rect(5, 12.5, 7.5, 8, 0.8)),
    boxB: tip(rect(6, 5.5, 5.5, 7, 0.8)),
    wheel: { d: circle(16.5, 19.5, 2), origin: [16.5, 19.5], tilted: { rotate: 90 } },
  },
  timing: Object.fromEntries(['frame', 'toe', 'boxA', 'boxB', 'wheel'].map((k) => [k, { ease: 'outBack' }])),
}));
