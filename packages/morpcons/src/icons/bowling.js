/** @mc-source  Bowling: standing ↔ strike — the ball drives up between the pins, which tip outward as flash lines pop. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

// classic bottle pin, 11 tall, standing on y = 13.5 (head, neck, belly, foot)
const pin = (cx, base = 13.5) => {
  const t = base - 11;
  const P = (x, y) => `${cx + x} ${t + y}`;
  return [
    `M ${P(-1.4, 1.4)}`,
    `A 1.4 1.4 0 0 1 ${P(1.4, 1.4)}`,
    `C ${P(1.4, 3.2)} ${P(0.9, 3.9)} ${P(1.7, 5.6)}`,
    `C ${P(2.5, 7.2)} ${P(2.8, 8.4)} ${P(2.8, 9.4)}`,
    `C ${P(2.8, 10.6)} ${P(2, 11)} ${P(2, 11)}`,
    `L ${P(-2, 11)}`,
    `C ${P(-2, 11)} ${P(-2.8, 10.6)} ${P(-2.8, 9.4)}`,
    `C ${P(-2.8, 8.4)} ${P(-2.5, 7.2)} ${P(-1.7, 5.6)}`,
    `C ${P(-0.9, 3.9)} ${P(-1.4, 3.2)} ${P(-1.4, 1.4)}`,
  ].join(' ');
};

const PINS = ['pinL', 'pinR'];
const BALL = ['ball', 'h1', 'h2', 'h3'];
const FLASH = ['f1', 'f2', 'f3'];
const roll = { y: -8.5 };
const dot = (x, y) => circle(x, y, 0.05);

export default registerMorpCon(defineMorpCon({
  name: 'bowling',
  title: 'Bowling',
  category: 'fitness',
  tier: 'paid',
  tags: ['bowling', 'pins', 'strike', 'ball', 'alley'],
  states: ['standing', 'strike'],
  duration: 620,
  parts: {
    pinL: { d: pin(6.5), strike: { origin: [6.5, 8], rotate: -50, x: -1.5, y: 4 } },
    pinR: { d: pin(17.5), strike: { origin: [17.5, 8], rotate: 50, x: 1.5, y: 4 } },
    ball: { d: circle(12, 18, 4), strike: roll },
    h1: { d: dot(12, 15.7), fill: 1, strike: roll },
    h2: { d: dot(14.3, 16.5), fill: 1, strike: roll },
    h3: { d: dot(13.1, 18.2), fill: 1, strike: roll },
    f1: { d: line(12, 2.5, 12, 3.8), draw: 0, strike: { draw: 1 } },
    f2: { d: line(6.2, 3.8, 7.6, 5.2), draw: 0, strike: { draw: 1 } },
    f3: { d: line(17.8, 3.8, 16.4, 5.2), draw: 0, strike: { draw: 1 } },
  },
  transitions: {
    'standing>strike': {
      ...Object.fromEntries(BALL.map((k) => [k, { span: 0.65, ease: 'in' }])),
      ...Object.fromEntries(PINS.map((k) => [k, { delay: 0.35, span: 0.65, ease: 'outBack' }])),
      ...Object.fromEntries(FLASH.map((k, i) => [k, { delay: 0.6 + i * 0.04, span: 0.32, ease: 'out', flash: 1 }])),
    },
    'strike>standing': {
      ...Object.fromEntries(FLASH.map((k) => [k, { span: 0.25 }])),
      ...Object.fromEntries(PINS.map((k) => [k, { span: 0.6, ease: 'inOut' }])),
      ...Object.fromEntries(BALL.map((k) => [k, { delay: 0.35, span: 0.65, ease: 'out' }])),
    },
  },
}));
