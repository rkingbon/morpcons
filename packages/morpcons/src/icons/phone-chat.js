/** @mc-source  Phone → Chat — the phone tips onto its side and its outline softens into a speech bubble; the home button becomes a typing dot. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob, circle, line, resample } from '../shapes.js';

// Rounded rectangle as 12 points (3 per corner), clockwise from the top-left.
function roundRect(x, y, w, h, r) {
  const R = x + w, B = y + h, m = r * 0.29;
  return [
    [x + r, y, 0.4], [R - r, y, 0.4], [R - m, y + m, 1], [R, y + r, 0.4], [R, B - r, 0.4], [R - m, B - m, 1],
    [R - r, B, 0.4], [x + r, B, 0.4], [x + m, B - m, 1], [x, B - r, 0.4], [x, y + r, 0.4], [x + m, y + m, 1],
  ];
}
// Bubble: wide rounded rect with a tail on the bottom edge (15 points).
const bubble = roundRect(3, 4, 18, 12.5, 3);
bubble.splice(7, 0, [10.5, 16.5, 0], [6.2, 20.6, 0], [7.6, 16.5, 0]);
const phone = align(resample(roundRect(6.5, 2.5, 11, 19, 2.6), 15), bubble);

const dots = { dotL: 8, dotR: 16 };

export default registerMorpCon(defineMorpCon({
  name: 'phone-chat',
  title: 'Phone to Chat',
  category: 'communication',
  tier: 'paid',
  tags: ['phone', 'mobile', 'chat', 'message', 'sms', 'text', 'conversation', 'contact', 'support'],
  states: ['phone', 'chat'],
  duration: 640,
  parts: {
    body: { d: blob(phone), chat: { d: blob(bubble) } },
    speaker: { d: line(10.5, 5.6, 13.5, 5.6), chat: { d: line(12, 10.25, 12, 10.25), draw: 0, opacity: 0 } },
    // The home button slides up to become the middle typing dot.
    home: { d: circle(12, 18.4, 0.9), fill: 1, chat: { d: circle(12, 10.25, 0.9) } },
    ...Object.fromEntries(Object.entries(dots).map(([k, x]) => [k, { d: circle(x, 10.25, 0.9), fill: 1, origin: [x, 10.25], scale: 0, chat: { scale: 1 } }])),
  },
  transitions: {
    'phone>chat': {
      speaker: { span: 0.3 },
      body: { delay: 0.05, span: 0.75, ease: 'spring' },
      home: { delay: 0.1, span: 0.65, ease: 'inOut' },
      dotL: { delay: 0.65, span: 0.35, ease: 'outBack' },
      dotR: { delay: 0.7, span: 0.3, ease: 'outBack' },
    },
    'chat>phone': {
      dotL: { span: 0.25 },
      dotR: { span: 0.25 },
      body: { delay: 0.1, span: 0.8, ease: 'inOut' },
      home: { delay: 0.15, span: 0.75, ease: 'inOut' },
      speaker: { delay: 0.65, span: 0.35 },
    },
  },
  loops: {
    chat: (t) => Object.fromEntries(['dotL', 'home', 'dotR'].map((k, i) => [k, { y: -Math.max(0, Math.sin(t / 220 - i * 0.9)) * 0.9 }])),
  },
}));
