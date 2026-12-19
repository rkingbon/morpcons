/** @mc-source  Encrypt: plain ↔ encrypted — the text lines on the page twist into asterisks and a tiny padlock snaps onto the corner. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polar, rect } from '../shapes.js';

const R = 2;
// one asterisk = 3 spokes; in plain state the spokes lie end to end as a text line
const star = (cx, cy) => [90, 30, 150].map((a) => {
  const [x1, y1] = polar(cx, cy, R, a - 180);
  const [x2, y2] = polar(cx, cy, R, a);
  return line(x1, y1, x2, y2);
}).join(' ');
const text = (x0, y, w) => [0, 1, 2].map((i) => line(x0 + (w * i) / 3, y, x0 + (w * (i + 1)) / 3, y)).join(' ');

const B = rect(14, 16, 7.5, 5.5, 1.3);
const SH = 'M 15.8 16 L 15.8 14.2 A 1.95 1.95 0 0 1 19.7 14.2 L 19.7 16';
const pop = { origin: [17.75, 18.5], opacity: 0, y: -3, encrypted: { opacity: 1, y: 0 } };

export default registerMorpCon(defineMorpCon({
  name: 'encrypt',
  title: 'Encrypt',
  category: 'privacy',
  tier: 'free',
  tags: ['encrypt', 'encryption', 'cipher', 'secure', 'e2ee', 'data'],
  states: ['plain', 'encrypted'],
  duration: 680,
  parts: {
    m: { role: 'mask', d: `${B} ${SH}`, fill: 1, maskWidth: 2.4, ...pop },
    page: { d: rect(3, 2, 15, 19, 2), mask: 'm' },
    a1: { d: text(6.5, 7, 4), encrypted: { d: star(8, 7.5) } },
    a2: { d: text(10.5, 7, 4), encrypted: { d: star(13.5, 7.5) } },
    b1: { d: text(6.5, 11.5, 4), encrypted: { d: star(8, 12.5) } },
    b2: { d: text(10.5, 11.5, 4), encrypted: { d: star(13.5, 12.5) } },
    c1: { d: line(6.5, 16, 10.5, 16), encrypted: { d: line(6.5, 17.5, 9.5, 17.5) } },
    body: { d: B, ...pop },
    shackle: { d: SH, ...pop },
  },
  transitions: {
    'plain>encrypted': {
      m: { delay: 0.45, span: 0.55, ease: 'outBack' },
      body: { delay: 0.45, span: 0.55, ease: 'outBack' },
      shackle: { delay: 0.45, span: 0.55, ease: 'outBack' },
      a1: { span: 0.5 }, a2: { delay: 0.05, span: 0.5 }, b1: { delay: 0.1, span: 0.5 }, b2: { delay: 0.15, span: 0.5 }, c1: { span: 0.5 },
    },
    'encrypted>plain': {
      m: { span: 0.4, ease: 'in' }, body: { span: 0.4, ease: 'in' }, shackle: { span: 0.4, ease: 'in' },
      a1: { delay: 0.35, span: 0.6 }, a2: { delay: 0.35, span: 0.6 }, b1: { delay: 0.35, span: 0.6 }, b2: { delay: 0.35, span: 0.6 }, c1: { delay: 0.35, span: 0.6 },
    },
  },
}));
