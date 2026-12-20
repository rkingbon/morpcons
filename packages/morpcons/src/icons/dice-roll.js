/** @mc-source  Dice Roll: one → three → six — the die tumbles a quarter turn and its pips slide into the next face. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, rect } from '../shapes.js';

const P = { C: [12, 12], TL: [8.1, 7.9], TR: [15.9, 7.9], ML: [8.1, 12], MR: [15.9, 12], BL: [8.1, 16.1], BR: [15.9, 16.1] };
const R = 0.95;
// Each pip: [position in one, three, six]. A pip that isn't on a face waits at the center, scaled to 0.
const pipMap = [
  ['C', 'C', 'ML'],
  ['C', 'TL', 'TL'],
  ['C', 'BR', 'BR'],
  ['C', 'C', 'TR'],
  ['C', 'C', 'BL'],
  ['C', 'C', 'MR'],
];
const shown = [[1, 1, 1], [0, 1, 1], [0, 1, 1], [0, 0, 1], [0, 0, 1], [0, 0, 1]];
const turn = { one: 0, three: 90, six: 180 };

const pips = {};
pipMap.forEach((pos, i) => {
  const [one, three, six] = pos.map((k) => circle(...P[k], R));
  pips[`p${i}`] = {
    d: one, fill: 1, scale: shown[i][0], rotate: 0,
    three: { d: three, scale: shown[i][1], rotate: turn.three },
    six: { d: six, scale: shown[i][2], rotate: turn.six },
  };
});

const tumble = (span) => ({ body: { span, ease: 'spring', hop: 2.5 }, ...Object.fromEntries(Object.keys(pips).map((k) => [k, { span, ease: 'spring', hop: 2.5 }])) });

export default registerMorpCon(defineMorpCon({
  name: 'dice-roll',
  title: 'Dice Roll',
  category: 'lifestyle',
  tier: 'free',
  tags: ['dice', 'die', 'roll', 'random', 'game', 'chance', 'luck', 'shuffle', 'board game'],
  states: ['one', 'three', 'six'],
  duration: 680,
  parts: {
    body: { d: rect(4, 4, 16, 16, 4), rotate: 0, three: { rotate: turn.three }, six: { rotate: turn.six } },
    ...pips,
  },
  transitions: {
    'one>three': tumble(1),
    'three>six': tumble(1),
    'one>six': tumble(1),
    'six>three': tumble(1),
    'three>one': tumble(1),
    'six>one': tumble(1),
  },
}));
