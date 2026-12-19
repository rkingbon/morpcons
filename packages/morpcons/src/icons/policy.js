/** @mc-source  Privacy Policy: closed ↔ open — the shield-marked page unfolds to full width, the shield tucks into the corner and text lines draw in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const NUM = /-?(?:\d+\.?\d*|\.\d+)/g;
const SHIELD =
  'M 12 21.5 C 7.5 20 4 17.5 4 12.5 L 4 5.5 C 6.5 5.5 9.5 4.5 12 2.5 C 14.5 4.5 17.5 5.5 20 5.5 L 20 12.5 C 20 17.5 16.5 20 12 21.5 Z';
const shieldAt = (x, y, w, h) => {
  let i = 0;
  return SHIELD.replace(NUM, (n) => String(Math.round((i++ % 2 === 0 ? x + ((n - 4) / 16) * w : y + ((n - 2.5) / 19) * h) * 1000) / 1000));
};

export default registerMorpCon(defineMorpCon({
  name: 'policy',
  title: 'Privacy Policy',
  category: 'privacy',
  tier: 'paid',
  tags: ['privacy policy', 'policy', 'terms', 'legal', 'data policy', 'document'],
  states: ['closed', 'open'],
  duration: 680,
  parts: {
    page: { d: rect(5.5, 3.5, 13, 17, 2), open: { d: rect(4, 2, 16, 20, 2) } },
    shield: { d: shieldAt(8.5, 7.5, 7, 8.5), open: { d: shieldAt(12.5, 14, 4.5, 5.5) } },
    l1: { d: line(7.5, 6.5, 7.5, 6.5), draw: 0, open: { d: line(8, 6.5, 16, 6.5), draw: 1 } },
    l2: { d: line(7.5, 10, 7.5, 10), draw: 0, open: { d: line(8, 10, 16, 10), draw: 1 } },
    l3: { d: line(7.5, 13.5, 7.5, 13.5), draw: 0, open: { d: line(8, 13.5, 11, 13.5), draw: 1 } },
  },
  timing: { page: { span: 0.55 }, shield: { span: 0.6 }, l1: { delay: 0.4, span: 0.4 }, l2: { delay: 0.5, span: 0.4 }, l3: { delay: 0.6, span: 0.4 } },
  transitions: {
    'open>closed': { l1: { delay: 0, span: 0.35 }, l2: { delay: 0, span: 0.35 }, l3: { delay: 0, span: 0.35 }, page: { delay: 0.3, span: 0.7 }, shield: { delay: 0.3, span: 0.7 } },
  },
}));
