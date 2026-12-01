/** @mc-source  Frog: sitting ↔ jumping — the folded back legs uncoil downward and the body leaps up with the front legs reaching out. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, poly } from '../shapes.js';

// Front view: wide head with two eye bumps on top.
const body = blob([
  [4.8, 10], [5.2, 6.4], [7.8, 4.6], [10.2, 6.2], [12, 6.8], [13.8, 6.2], [16.2, 4.6], [18.8, 6.4],
  [19.2, 10], [18.6, 13.6], [15.4, 16.2], [12, 16.8], [8.6, 16.2], [5.4, 13.6],
]);
const LIFT = { y: -3 };
const mirror = (pts) => pts.map(([x, y]) => [24 - x, y]);
const hindSit = [[6.2, 14.6], [2.8, 17.4], [4, 20.4], [7.6, 20.4]];
const hindJump = [[7.6, 12.8], [6, 16.2], [4.8, 19.4], [3.6, 21]];
const frontSit = [[9.4, 16.4], [9, 20.4], [10.6, 20.4]];
const frontJump = [[5.6, 10.2], [3.8, 8.2], [2.8, 5.8]];
const legs = (a) => `${poly(...a)} ${poly(...mirror(a))}`;

export default registerMorpCon(defineMorpCon({
  name: 'frog',
  title: 'Frog',
  category: 'creatures',
  tier: 'paid',
  tags: ['frog', 'toad', 'pond', 'jump', 'amphibian'],
  states: ['sitting', 'jumping'],
  duration: 620,
  parts: {
    body: { d: body, jumping: LIFT },
    eyes: { d: `${circle(7.8, 7.2, 0.8)} ${circle(16.2, 7.2, 0.8)}`, fill: 1, jumping: LIFT },
    mouth: { d: blob([[9, 11.4], [12, 12.8], [15, 11.4]], { closed: false }), jumping: LIFT },
    hind: { d: legs(hindSit), jumping: { d: legs(hindJump) } },
    front: { d: legs(frontSit), jumping: { d: legs(frontJump) } },
  },
  transitions: {
    'sitting>jumping': {
      hind: { span: 0.6, ease: 'out' },
      body: { delay: 0.1, span: 0.9, ease: 'outBack' },
      eyes: { delay: 0.1, span: 0.9, ease: 'outBack' },
      mouth: { delay: 0.1, span: 0.9, ease: 'outBack' },
      front: { delay: 0.2, span: 0.8, ease: 'outBack' },
    },
    'jumping>sitting': {
      front: { span: 0.6 },
      body: { delay: 0.1, span: 0.9, ease: 'spring' },
      eyes: { delay: 0.1, span: 0.9, ease: 'spring' },
      mouth: { delay: 0.1, span: 0.9, ease: 'spring' },
      hind: { delay: 0.2, span: 0.8, ease: 'out' },
    },
  },
}));
