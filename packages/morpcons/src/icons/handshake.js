/** @mc-source  Handshake: apart ↔ shaking — the two hands slide in from the sides, lock into a clasp and give one shake. */
import { defineMorpCon, registerMorpCon } from '../core.js';

// Classic clasped-hands outline (Lucide-style), drawn at 78% so the hands have room to part.
const LEFT = {
  arm: 'M 3 3 L 2 14 L 8.5 20.5 A 1 1 0 1 0 11.5 17.5',
  fingers: 'M 11 17 L 13 19 A 1 1 0 1 0 16 16',
  sleeve: 'M 3 4 L 11 4',
};
const RIGHT = {
  hand: 'M 14 14 L 16.5 16.5 A 1 1 0 1 0 19.5 13.5 L 15.62 9.62 A 3 3 0 0 0 11.38 9.62 L 10.5 10.5 A 1 1 0 1 1 7.5 7.5 L 10.31 4.69 A 5.79 5.79 0 0 1 17.37 3.82 L 17.84 4.1 A 2 2 0 0 0 19.26 4.35 L 21 4',
  cuff: 'M 21 3 L 22 14 L 20 14',
};
const side = (d, s) => ({ d, origin: [12, 12], scale: 0.78, x: s * 2.7, rotate: s * 6, shaking: { x: 0, rotate: 0 } });

export default registerMorpCon(defineMorpCon({
  name: 'handshake',
  title: 'Handshake',
  category: 'people',
  tier: 'free',
  tags: ['handshake', 'deal', 'agreement', 'partnership', 'welcome', 'trust'],
  states: ['apart', 'shaking'],
  duration: 760,
  parts: {
    arm: side(LEFT.arm, -1),
    fingers: side(LEFT.fingers, -1),
    sleeve: side(LEFT.sleeve, -1),
    hand: side(RIGHT.hand, 1),
    cuff: side(RIGHT.cuff, 1),
  },
  timing: Object.fromEntries(['arm', 'fingers', 'sleeve', 'hand', 'cuff'].map((k) => [k, { span: 1, ease: 'out' }])),
  transitions: {
    'apart>shaking': Object.fromEntries(['arm', 'fingers', 'sleeve', 'hand', 'cuff'].map((k) => [k, { span: 1, ease: 'out', hop: 1.2 }])),
  },
}));
