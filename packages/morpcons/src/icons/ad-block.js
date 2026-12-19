/** @mc-source  Ad Blocker: allowed ↔ blocked — a stop hand presses up over the AD box, cutting into it, and the letters fade. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

const HAND = 'M 14 22 L 14 19 L 11.6 16.2 C 10.9 15.2 11.9 14 12.9 14.7 L 14 15.6 L 14 11 C 14 9.3 15.5 8.5 17.5 8.5 C 19.5 8.5 21 9.3 21 11 L 21 18.5 L 20 22';
const FINGERS = 'M 16.3 9 L 16.3 12.3 M 18.7 9 L 18.7 12.3';
const slide = { y: 7, opacity: 0, blocked: { y: 0, opacity: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'ad-block',
  title: 'Ad Blocker',
  category: 'privacy',
  tier: 'paid',
  tags: ['ad block', 'adblock', 'ads', 'blocker', 'content filter', 'browser'],
  states: ['allowed', 'blocked'],
  duration: 560,
  parts: {
    m: { role: 'mask', d: HAND + ' Z', fill: 1, maskWidth: 2.6, ...slide },
    box: { d: rect(2, 4, 17, 12, 2.5), mask: 'm' },
    a: { d: 'M 5.5 13 L 7.5 7 L 9.5 13 M 6.2 11 L 8.8 11', mask: 'm', blocked: { opacity: 0.3 } },
    dl: { d: 'M 11.5 7 L 11.5 13 L 12.8 13 C 15.6 13 15.6 7 12.8 7 Z', mask: 'm', blocked: { opacity: 0.3 } },
    hand: { d: HAND, ...slide },
    fingers: { d: FINGERS, ...slide },
  },
  timing: { m: { span: 0.65, ease: 'outBack' }, hand: { span: 0.65, ease: 'outBack' }, fingers: { span: 0.65, ease: 'outBack' }, a: { delay: 0.35, span: 0.65 }, dl: { delay: 0.35, span: 0.65 } },
}));
