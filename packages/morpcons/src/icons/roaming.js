/** @mc-source  Roaming: off ↔ on — the signal bars tuck in and a globe orbit arrow wraps around them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, arcHead, line } from '../shapes.js';

// signal bars: tall and spread when home, compact inside the orbit when roaming
const offX = [6, 12, 18], offTop = [15, 10, 5], offBottom = 19.5;
const onX = [8, 12, 16], onTop = [17, 14, 11], onBottom = 20;
const bars = {};
onX.forEach((x, i) => {
  bars[`b${i}`] = {
    d: line(offX[i], offBottom, offX[i], offTop[i]),
    on: { d: line(x, onBottom, x, onTop[i]) },
  };
});

export default registerMorpCon(defineMorpCon({
  name: 'roaming',
  title: 'Roaming',
  category: 'networks',
  tier: 'paid',
  tags: ['roaming', 'travel', 'carrier', 'international', 'cellular', 'abroad'],
  states: ['off', 'on'],
  duration: 560,
  parts: {
    ...bars,
    orbit: { d: arc(12, 14, 9, 195, 340), draw: 0, on: { draw: 1 } },
    head: { d: arcHead(12, 14, 9, 340, 3), opacity: 0, on: { opacity: 1 } },
  },
  transitions: {
    'off>on': {
      b0: { span: 0.5 }, b1: { span: 0.5, delay: 0.05 }, b2: { span: 0.5, delay: 0.1 },
      orbit: { delay: 0.3, span: 0.6, ease: 'out' },
      head: { delay: 0.75, span: 0.25, pop: 0.3 },
    },
    'on>off': {
      head: { span: 0.25 },
      orbit: { span: 0.55, ease: 'in' },
      b0: { delay: 0.4, span: 0.6 }, b1: { delay: 0.45, span: 0.55 }, b2: { delay: 0.5, span: 0.5, ease: 'outBack' },
    },
  },
}));
