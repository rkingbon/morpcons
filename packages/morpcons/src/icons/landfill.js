/** @mc-source  Landfill: low ↔ high — the waste mound grows taller and a tied rubbish bag tumbles onto the new top. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

const mound = (h) => `M 2.5 20 C 5.5 20 6.5 ${h} 12 ${h} C 17.5 ${h} 18.5 20 21.5 20`;
const BAG = blob([[11, 4.4, 0], [13, 4.4, 0], [12.5, 5.8, 0], [14.8, 7.8, 1], [12, 9.4, 1], [9.2, 7.8, 1], [11.5, 5.8, 0]]);

export default registerMorpCon(defineMorpCon({
  name: 'landfill',
  title: 'Landfill',
  category: 'ecology',
  tier: 'paid',
  tags: ['landfill', 'waste', 'dump', 'garbage', 'trash'],
  states: ['low', 'high'],
  duration: 760,
  parts: {
    ground: { d: line(2, 20, 22, 20) },
    mound: { d: mound(14.5), high: { d: mound(9.6) } },
    junkA: { d: line(8, 18, 10, 16.6), high: { d: line(7.6, 17.4, 9.8, 14.6) } },
    junkB: { d: line(13.6, 16.8, 15.8, 17.8), high: { d: line(13.4, 13.6, 16, 15.4) } },
    bag: { d: BAG, origin: [12, 9.4], y: 5, opacity: 0, x: 7, rotate: 90, high: { y: 0, x: 0, rotate: 0, opacity: 1 } },
  },
  timing: { mound: { span: 0.6, ease: 'out' }, junkA: { span: 0.6, ease: 'out' }, junkB: { span: 0.6, ease: 'out' } },
  transitions: {
    'low>high': { bag: { delay: 0.35, span: 0.65, ease: 'out', hop: 4 } },
    'high>low': { bag: { span: 0.45, ease: 'in' }, mound: { delay: 0.3, span: 0.6 }, junkA: { delay: 0.3, span: 0.6 }, junkB: { delay: 0.3, span: 0.6 } },
  },
}));
