/** @mc-source  Bulletin Board: empty ↔ posted — a note drops onto the corkboard beside the old one and a pin pushes in at its top. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const PIN = [15.5, 8.5];

export default registerMorpCon(defineMorpCon({
  name: 'bulletin-board',
  title: 'Bulletin Board',
  category: 'community',
  tier: 'paid',
  tags: ['bulletin board', 'announcements', 'notice board', 'pinboard', 'community', 'news'],
  states: ['empty', 'posted'],
  duration: 720,
  parts: {
    board: { d: rect(2, 3, 20, 15, 2) },
    legs: { d: `${line(6, 18, 5, 21)} ${line(18, 18, 19, 21)}` },
    old: { d: rect(5.5, 7, 5, 6, 0.6) },
    oldPin: { d: circle(8, 7, 0.4), fill: 1 },
    note: { d: rect(12.5, 8.5, 6, 6.5, 0.6), opacity: 0, y: -7, posted: { opacity: 1, y: 0 } },
    pin: { d: circle(PIN[0], PIN[1], 1.3), fill: 1, origin: PIN, opacity: 0, scale: 2, posted: { opacity: 1, scale: 1 } },
  },
  transitions: {
    'empty>posted': { note: { span: 0.5, ease: 'outBack' }, pin: { delay: 0.5, span: 0.5, ease: 'in' } },
    'posted>empty': { pin: { span: 0.4, ease: 'out' }, note: { delay: 0.3, span: 0.6, ease: 'in' } },
  },
}));
