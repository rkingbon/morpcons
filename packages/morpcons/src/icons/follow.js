/** @mc-source  Follow: follow ↔ following — the plus in the pill button spins into a check as the pill fills and cuts it out. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const PLUS = 'M 7.5 9.5 L 7.5 14.5 M 5 12 L 10 12';
const CHECK = 'M 5 12.2 L 7 14.2 M 7 14.2 L 10.2 10.2';
const TEXT = line(13, 12, 17.5, 12);
const G = [7.5, 12];

export default registerMorpCon(defineMorpCon({
  name: 'follow',
  title: 'Follow',
  category: 'community',
  tier: 'free',
  tags: ['follow', 'following', 'subscribe', 'social', 'creator', 'connect'],
  states: ['follow', 'following'],
  duration: 620,
  parts: {
    m: { role: 'mask', d: PLUS + ' ' + TEXT, maskWidth: 2, opacity: 0, following: { d: CHECK + ' ' + TEXT, opacity: 1 } },
    pill: { d: rect(2, 6.5, 20, 11, 5.5), mask: 'm', origin: [12, 12], following: { fill: 1 } },
    glyph: { d: PLUS, origin: G, following: { d: CHECK, rotate: 360, opacity: 0 } },
    text: { d: TEXT, following: { opacity: 0 } },
  },
  transitions: {
    'follow>following': {
      glyph: { span: 0.6, ease: 'out' },
      text: { delay: 0.35, span: 0.3 },
      m: { delay: 0.3, span: 0.5 },
      pill: { delay: 0.3, span: 0.5, pop: 0.06 },
    },
    'following>follow': {
      pill: { span: 0.5 }, m: { span: 0.5 }, text: { span: 0.3 },
      glyph: { delay: 0.2, span: 0.8, ease: 'out' },
    },
  },
}));
