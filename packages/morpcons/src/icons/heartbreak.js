/** @mc-source  Heartbreak: whole ↔ broken — a zigzag crack runs down the heart and the two halves tip apart. */
import { defineMorpCon, registerMorpCon } from '../core.js';

const s = 0.86;
const r = (n) => Math.round(n * 100) / 100;
const P = (x, y) => `${r(12 + (x - 12) * s)} ${r(12.6 + (y - 11.8) * s)}`;
const CRACK = 'M ' + [[12, 6], [10.3, 9.8], [13.3, 13], [11, 16.4], [12, 20]].map(([x, y]) => P(x, y)).join(' L ');
const LEFT = `M ${P(12, 6)} C ${P(11.2, 4.6)} ${P(9.8, 3.6)} ${P(8, 3.6)} C ${P(5.4, 3.6)} ${P(3, 5.6)} ${P(3, 8.6)} C ${P(3, 14.6)} ${P(12, 20)} ${P(12, 20)}`;
const RIGHT = `M ${P(12, 6)} C ${P(12.8, 4.6)} ${P(14.2, 3.6)} ${P(16, 3.6)} C ${P(18.6, 3.6)} ${P(21, 5.6)} ${P(21, 8.6)} C ${P(21, 14.6)} ${P(12, 20)} ${P(12, 20)}`;
const BOT = P(12, 20).split(' ').map(Number);
const L = { origin: BOT, broken: { rotate: -11, x: -1.3 } };
const R = { origin: BOT, broken: { rotate: 11, x: 1.3 } };
const tip = { delay: 0.35, span: 0.65, ease: 'outBack' };

export default registerMorpCon(defineMorpCon({
  name: 'heartbreak',
  title: 'Heartbreak',
  category: 'community',
  tier: 'paid',
  tags: ['heartbreak', 'unlike', 'breakup', 'sad', 'broken heart', 'unfollow'],
  states: ['whole', 'broken'],
  duration: 680,
  parts: {
    left: { d: LEFT, ...L },
    right: { d: RIGHT, ...R },
    crackL: { d: CRACK, draw: 0.4, ...L, broken: { ...L.broken, draw: 1 } },
    crackR: { d: CRACK, draw: 0.4, ...R, broken: { ...R.broken, draw: 1 } },
  },
  timing: {
    left: tip,
    right: tip,
    crackL: { span: 1, ease: 'inOut' },
    crackR: { span: 1, ease: 'inOut' },
  },
  transitions: {
    'broken>whole': { left: { delay: 0, span: 0.7 }, right: { delay: 0, span: 0.7 } },
  },
}));
