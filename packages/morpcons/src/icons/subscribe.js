/** @mc-source  Subscribe: idle ↔ subscribed — a bell pops onto the play card's corner and rings once. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon, rect } from '../shapes.js';

const BELL = 'M 14.6 19.6 L 15.8 18.4 L 15.8 16 A 2.7 2.7 0 0 1 21.2 16 L 21.2 18.4 L 22.4 19.6 Z';
const CLAP = line(17.6, 21.8, 19.4, 21.8);
const O = [18.5, 13.3];
const pop = { origin: O, opacity: 0, scale: 0.3, subscribed: { opacity: 1, scale: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'subscribe',
  title: 'Subscribe',
  category: 'community',
  tier: 'free',
  tags: ['subscribe', 'channel', 'youtube', 'notifications', 'follow', 'creator'],
  states: ['idle', 'subscribed'],
  duration: 900,
  parts: {
    m: { role: 'mask', d: BELL + ' ' + CLAP, fill: 1, maskWidth: 3.6, ...pop },
    card: { d: rect(2, 4, 18, 14, 3), mask: 'm' },
    play: { d: polygon([9, 7.8], [14, 11], [9, 14.2]), mask: 'm' },
    bell: { d: BELL, ...pop },
    clapper: { d: CLAP, ...pop },
  },
  transitions: {
    'idle>subscribed': {
      m: { span: 0.35, ease: 'outBack' },
      bell: { span: 1, ease: 'outBack', wiggle: 22 },
      clapper: { span: 1, ease: 'outBack', wiggle: 30 },
    },
    'subscribed>idle': { m: { span: 0.4 }, bell: { span: 0.4 }, clapper: { span: 0.4 } },
  },
}));
