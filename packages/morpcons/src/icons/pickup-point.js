/** @mc-source  Pickup Point: ready ↔ collected — the box under the pin lifts away, the pin settles down and its dot becomes a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const pin = 'M 12 13 C 12 13 7 9.5 7 7 A 5 5 0 0 1 17 7 C 17 9.5 12 13 12 13 Z';
const pinDown = 'M 12 19.5 C 12 19.5 5.5 14 5.5 10 A 6.5 6.5 0 0 1 18.5 10 C 18.5 14 12 19.5 12 19.5 Z';
const away = { opacity: 0, x: 4, y: -3, rotate: 14 };

export default registerMorpCon(defineMorpCon({
  name: 'pickup-point',
  title: 'Pickup Point',
  category: 'shipping',
  tier: 'paid',
  tags: ['pickup', 'click and collect', 'collection point', 'store pickup', 'parcel shop'],
  states: ['ready', 'collected'],
  revert: { collected: 1800 },
  duration: 600,
  parts: {
    pin: { d: pin, collected: { d: pinDown } },
    dot: { d: circle(12, 7, 1.5), collected: { d: circle(12, 10, 0.5), opacity: 0 } },
    check: { d: poly([9.2, 10.2], [11.2, 12.2], [14.8, 8.4]), draw: 0, collected: { draw: 1 } },
    box: { d: rect(6.5, 15, 11, 6.5, 1.2), origin: [12, 18], collected: away },
    tape: { d: line(12, 15, 12, 17.5), origin: [12, 18], collected: away },
  },
  transitions: {
    'ready>collected': {
      box: { span: 0.5, ease: 'in' }, tape: { span: 0.5, ease: 'in' },
      pin: { delay: 0.3, span: 0.6, ease: 'outBack' }, dot: { delay: 0.3, span: 0.4 },
      check: { delay: 0.6, span: 0.4, ease: 'out' },
    },
    'collected>ready': {
      check: { span: 0.3 },
      pin: { delay: 0.1, span: 0.6 }, dot: { delay: 0.4, span: 0.5 },
      box: { delay: 0.4, span: 0.6, ease: 'out', hop: 0.8 }, tape: { delay: 0.4, span: 0.6, ease: 'out', hop: 0.8 },
    },
  },
}));
