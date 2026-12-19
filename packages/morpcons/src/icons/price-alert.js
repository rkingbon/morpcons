/** @mc-source  Price Alert: off ↔ on — the little bell on the price tag swings, rings and fills in as two ring lines flash. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polygon } from '../shapes.js';

const P = [17.5, 3.2];
const BELL = 'M 14 10.5 C 14.8 9.8 14.7 8.6 14.7 7 A 2.8 2.8 0 0 1 20.3 7 C 20.3 8.6 20.2 9.8 21 10.5 Z';
const ring = { span: 0.9, wiggle: 16 };
const wave = { draw: 0, opacity: 0, on: { draw: 1, opacity: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'price-alert',
  title: 'Price Alert',
  category: 'retail',
  tier: 'paid',
  tags: ['price alert', 'watch price', 'notify', 'deal alert', 'tracker'],
  states: ['off', 'on'],
  duration: 800,
  parts: {
    m: { role: 'mask', d: BELL, fill: 1, maskWidth: 2.4, origin: P },
    tag: { d: polygon([2.5, 15.5], [7, 11], [17, 11], [17, 20], [7, 20]), mask: 'm' },
    hole: { d: circle(7.3, 15.5, 0.4), fill: 1 },
    bell: { d: BELL, origin: P, on: { fill: 1 } },
    clapper: { d: line(16.5, 12.2, 18.5, 12.2), origin: P },
    waveL: { d: line(12.8, 4.2, 13.8, 5.4), ...wave },
    waveR: { d: line(22.2, 4.2, 21.2, 5.4), ...wave },
  },
  transitions: {
    'off>on': {
      m: ring, bell: { ...ring, fill: 0 }, clapper: { span: 0.9, wiggle: 22 },
      waveL: { delay: 0.35, span: 0.5, ease: 'out' }, waveR: { delay: 0.35, span: 0.5, ease: 'out' },
    },
    'on>off': { waveL: { span: 0.35 }, waveR: { span: 0.35 } },
  },
}));
