/** @mc-source  Controller → Trophy — the gamepad's body pulls into a cup, its grips settle into a base and handles draw on. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line, sparkle } from '../shapes.js';

// Gamepad: 16 points, clockwise from the top center. Grips hang down at both sides.
const pad = [
  [12, 7.4, 0], [16.8, 7, 0.6], [19.6, 8.2], [21, 12], [21.4, 16.6], [20, 19.2], [17.8, 18.6], [15.8, 15.8, 0.5],
  [12, 15.8, 0], [8.2, 15.8, 0.5], [6.2, 18.6], [4, 19.2], [2.6, 16.6], [3, 12], [4.4, 8.2], [7.2, 7, 0.6],
];
// Trophy cup on a stem and base: same 16 points (the handles are separate strokes).
const cup = [
  [12, 4, 0], [17.2, 4, 0.2], [17, 7.8], [15.6, 10.8], [13, 13, 0.4], [13, 16.4, 0], [15.6, 17.4, 0.2], [16.6, 20, 0.2],
  [12, 20, 0], [7.4, 20, 0.2], [8.4, 17.4, 0.2], [11, 16.4, 0], [11, 13, 0.4], [8.4, 10.8], [7, 7.8], [6.8, 4, 0.2],
];
const handleR = blob([[17.4, 5.6], [20.4, 5.8], [19.8, 9.2], [16.2, 10.8]], { closed: false });
const handleL = blob([[6.6, 5.6], [3.6, 5.8], [4.2, 9.2], [7.8, 10.8]], { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'controller-trophy',
  title: 'Controller to Trophy',
  category: 'lifestyle',
  tier: 'paid',
  tags: ['controller', 'gamepad', 'trophy', 'game', 'gaming', 'win', 'victory', 'achievement', 'award', 'esports'],
  states: ['playing', 'won'],
  duration: 700,
  parts: {
    body: { d: blob(pad), won: { d: blob(cup) } },
    dpadH: { d: line(5.8, 11.6, 9.4, 11.6), won: { draw: 0, opacity: 0 } },
    dpadV: { d: line(7.6, 9.8, 7.6, 13.4), won: { draw: 0, opacity: 0 } },
    btnA: { d: circle(15.6, 12.4, 0.9), fill: 1, origin: [15.6, 12.4], won: { scale: 0 } },
    btnB: { d: circle(17.8, 10.4, 0.9), fill: 1, origin: [17.8, 10.4], won: { scale: 0 } },
    handleL: { d: handleL, draw: 0, won: { draw: 1 } },
    handleR: { d: handleR, draw: 0, won: { draw: 1 } },
    star: { d: sparkle(12, 8.2, 2.4, 0.85), fill: 1, scale: 0, origin: [12, 8.2], won: { scale: 1 } },
  },
  transitions: {
    'playing>won': {
      dpadH: { span: 0.25 }, dpadV: { span: 0.25 },
      btnA: { span: 0.25 }, btnB: { span: 0.25 },
      body: { delay: 0.12, span: 0.75, ease: 'spring', hop: 2 },
      handleL: { delay: 0.5, span: 0.4 }, handleR: { delay: 0.5, span: 0.4 },
      star: { delay: 0.6, span: 0.4, ease: 'outBack' },
    },
    'won>playing': {
      star: { span: 0.25 },
      handleL: { span: 0.25 }, handleR: { span: 0.25 },
      body: { delay: 0.15, span: 0.7, ease: 'inOut' },
      dpadH: { delay: 0.7, span: 0.3 }, dpadV: { delay: 0.7, span: 0.3 },
      btnA: { delay: 0.72, span: 0.28, ease: 'outBack' }, btnB: { delay: 0.75, span: 0.25, ease: 'outBack' },
    },
  },
}));
