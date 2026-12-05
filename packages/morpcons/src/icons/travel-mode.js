/** @mc-source  Travel Mode: walk → bike → car → transit — wheels roll in under the walker, then stay and resize as the body becomes a bike frame, a car and a bus. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const STATES = ['walk', 'bike', 'car', 'transit'];
// a part that is shown only in some states; hidden states shrink it toward `origin` and fade it
const only = (list, extra = {}) => Object.fromEntries(STATES.map((s) => [s, list.includes(s) ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }]).map(([s, v]) => [s, { ...v, ...(extra[s] || {}) }]));

const wheel = (L) => ({
  walk: circle(L ? 9 : 15, 21, 0.01),
  bike: circle(L ? 6 : 18, 16.5, 4),
  car: circle(L ? 7 : 17, 17, 2.2),
  transit: circle(L ? 8.5 : 15.5, 19.5, 1.3),
});
const wheelPart = (L) => {
  const w = wheel(L);
  return {
    d: w.walk, opacity: 0,
    walk: { opacity: 0 },
    bike: { d: w.bike, opacity: 1 },
    car: { d: w.car, opacity: 1 },
    transit: { d: w.transit, opacity: 1, fill: 1 },
  };
};

export default registerMorpCon(defineMorpCon({
  name: 'travel-mode',
  title: 'Travel Mode',
  category: 'maps',
  tier: 'free',
  tags: ['travel', 'mode', 'walk', 'drive', 'transit', 'commute'],
  states: STATES,
  duration: 560,
  parts: {
    wheelL: wheelPart(true),
    wheelR: wheelPart(false),
    head: { d: circle(13.5, 4.5, 2), origin: [13.5, 4.5], ...only(['walk']) },
    walker: { d: 'M 8.5 21 L 11.5 15 L 15 21 M 11.5 15 L 13 9 M 8.5 13 L 13 9 L 16.5 12', origin: [12, 15], ...only(['walk']) },
    frame: { d: 'M 6 16.5 L 10 10 L 15.5 10 L 18 16.5 M 10 10 L 12 16.5 L 15.5 10 M 8.5 7.5 L 11 7.5', origin: [12, 13], ...only(['bike']) },
    car: {
      d: 'M 4.8 17 L 3 17 L 3 12.5 L 6.5 11.5 L 9 7.5 L 15 7.5 L 18 11.5 L 21 12.5 L 21 17 L 19.2 17 M 9.2 17 L 14.8 17',
      origin: [12, 13], ...only(['car']),
    },
    bus: { d: rect(5, 3, 14, 14.5, 3), origin: [12, 10], ...only(['transit']) },
    window: { d: line(5, 10.5, 19, 10.5), origin: [12, 10], ...only(['transit']) },
  },
  transitions: {
    'walk>bike': { head: { span: 0.4 }, walker: { span: 0.4 }, wheelL: { delay: 0.2, span: 0.8, ease: 'outBack' }, wheelR: { delay: 0.25, span: 0.75, ease: 'outBack' }, frame: { delay: 0.35, span: 0.65, ease: 'outBack' } },
    'bike>car': { frame: { span: 0.4 }, wheelL: { span: 0.8, ease: 'outBack' }, wheelR: { span: 0.8, ease: 'outBack' }, car: { delay: 0.3, span: 0.7, ease: 'outBack' } },
    'car>transit': { car: { span: 0.4 }, wheelL: { span: 0.8, ease: 'outBack' }, wheelR: { span: 0.8, ease: 'outBack' }, bus: { delay: 0.3, span: 0.7, ease: 'outBack' }, window: { delay: 0.45, span: 0.55 } },
    'transit>walk': { bus: { span: 0.45 }, window: { span: 0.35 }, wheelL: { span: 0.5 }, wheelR: { span: 0.5 }, head: { delay: 0.4, span: 0.6, ease: 'outBack' }, walker: { delay: 0.35, span: 0.65, ease: 'outBack' } },
  },
}));
